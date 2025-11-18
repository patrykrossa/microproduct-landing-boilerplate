import { Title, Text, Badge, Group, Stack } from '@mantine/core';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import WidthContainer from '@/components/shared/WidthContainer';
import { projectConstants } from '@/consts';

interface BlogPostProps {
	params: Promise<{
		slug: string;
	}>;
}

async function getPost(slug: string) {
	const filePath = path.join(process.cwd(), 'content/blog', `${slug}.mdx`);

	if (!fs.existsSync(filePath)) {
		return null;
	}

	const fileContents = fs.readFileSync(filePath, 'utf8');
	const { data, content } = matter(fileContents);

	return {
		frontmatter: {
			title: data.title || slug,
			description: data.description || '',
			date: data.date || '',
			tags: data.tags || [],
			author: data.author || '',
			slug,
		},
		content,
	};
}

export async function generateStaticParams() {
	const contentDir = path.join(process.cwd(), 'content/blog');

	if (!fs.existsSync(contentDir)) {
		return [];
	}

	const files = fs.readdirSync(contentDir);

	return files
		.filter((file) => file.endsWith('.mdx'))
		.map((file) => ({
			slug: file.replace('.mdx', ''),
		}));
}

export async function generateMetadata({ params }: BlogPostProps) {
	const { slug } = await params;
	const post = await getPost(slug);

	if (!post) {
		return {
			title: 'Post Not Found',
		};
	}

	return {
		title: post.frontmatter.title,
		description: post.frontmatter.description,
		openGraph: {
			title: post.frontmatter.title,
			description: post.frontmatter.description,
			image: projectConstants.metadata.openGraph.image,
			siteName: `${projectConstants.metadata.openGraph.url}/blog/${slug}`,
			url: `${projectConstants.metadata.openGraph.url}/blog/${slug}`,
			type: 'article',
		},
	};
}

export default async function BlogPostPage({ params }: BlogPostProps) {
	const { slug } = await params;
	const post = await getPost(slug);

	if (!post) {
		notFound();
	}

	return (
		<WidthContainer>
			<article>
				<Stack gap='lg' py='150px'>
					<div>
						<Title order={1} mb='sm'>
							{post.frontmatter.title}
						</Title>

						<Group gap='md' mb='sm'>
							<Text size='sm' c='dimmed'>
								{new Date(post.frontmatter.date).toLocaleDateString('en-US', {
									year: 'numeric',
									month: 'long',
									day: 'numeric',
								})}
							</Text>

							{post.frontmatter.author && (
								<>
									<Text size='sm' c='dimmed'>
										•
									</Text>
									<Text size='sm' c='dimmed'>
										{post.frontmatter.author}
									</Text>
								</>
							)}
						</Group>

						{post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
							<Group gap='xs'>
								{post.frontmatter.tags.map((tag: string) => (
									<Badge key={tag} variant='light'>
										{tag}
									</Badge>
								))}
							</Group>
						)}
					</div>

					<div>
						<MDXRemote
							source={post.content}
							components={{
								pre: (props) => (
									<pre
										{...props}
										style={{
											whiteSpace: 'pre-wrap', // wrap long lines
											wordBreak: 'break-word', // break long words
											overflowX: 'hidden', // no horizontal scroll
											padding: '1rem',
											borderRadius: '0.5rem',
										}}
									/>
								),
								code: (props) => (
									<code
										{...props}
										style={{
											whiteSpace: 'pre-wrap',
											wordBreak: 'break-word',
										}}
									/>
								),
							}}
						/>
					</div>
				</Stack>
			</article>
		</WidthContainer>
	);
}
