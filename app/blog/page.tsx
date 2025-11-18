import { Title, Text, Card, Group, Badge, Stack } from '@mantine/core';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';
import WidthContainer from '@/components/shared/WidthContainer';
import { projectConstants } from '@/consts';

interface BlogPost {
	slug: string;
	title: string;
	description: string;
	date: string;
	tags?: string[];
}

export const metadata = {
	title: `Blog – ${projectConstants.brand.name}`,
	description: projectConstants.metadata.blogDescription,
	openGraph: {
		title: `Blog – ${projectConstants.brand.name}`,
		description: projectConstants.metadata.blogDescription,
		image: projectConstants.metadata.openGraph.image,
		siteName: `${projectConstants.metadata.openGraph.url}/blog`,
		url: `${projectConstants.metadata.openGraph.url}/blog`,
		type: 'website',
	},
};

async function getBlogPosts(): Promise<BlogPost[]> {
	const contentDir = path.join(process.cwd(), 'content/blog');

	if (!fs.existsSync(contentDir)) {
		return [];
	}

	const files = fs.readdirSync(contentDir);
	const posts = files
		.filter((file) => file.endsWith('.mdx'))
		.map((file) => {
			const slug = file.replace('.mdx', '');
			const filePath = path.join(contentDir, file);
			const fileContents = fs.readFileSync(filePath, 'utf8');
			const { data } = matter(fileContents);

			return {
				slug,
				title: data.title || slug,
				description: data.description || '',
				date: data.date || '',
				tags: data.tags || [],
			};
		})
		.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

	return posts;
}

export default async function BlogPage() {
	const posts = await getBlogPosts();

	return (
		<WidthContainer>
			<Stack gap='xl' py='150px'>
				<div>
					<Title order={1} mb='sm'>
						Blog
					</Title>
					<Text c='dimmed' size='lg'>
						Research, thoughts, and updates on LLM security, jailbreak
						detection, and safer AI systems.
					</Text>
				</div>

				<Stack gap='md'>
					{posts.length === 0 ? (
						<Text c='dimmed'>No blog posts yet.</Text>
					) : (
						posts.map((post) => (
							<Link
								key={post.slug}
								href={`/blog/${post.slug}`}
								style={{ textDecoration: 'none', color: 'inherit' }}>
								<Card
									padding='lg'
									radius='md'
									withBorder
									bd={`1px solid ${projectConstants.brand.primaryColorOpacity}`}
									bg='none'>
									<Stack gap='sm'>
										<div>
											<Title order={3} mb={4}>
												{post.title}
											</Title>
											<Text size='sm' c='dimmed'>
												{new Date(post.date).toLocaleDateString('en-US', {
													year: 'numeric',
													month: 'long',
													day: 'numeric',
												})}
											</Text>
										</div>

										{post.description && (
											<Text c='dimmed'>{post.description}</Text>
										)}

										{post.tags && post.tags.length > 0 && (
											<Group gap='xs'>
												{post.tags.map((tag) => (
													<Badge key={tag} variant='light' size='sm'>
														{tag}
													</Badge>
												))}
											</Group>
										)}
									</Stack>
								</Card>
							</Link>
						))
					)}
				</Stack>
			</Stack>
		</WidthContainer>
	);
}
