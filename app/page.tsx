import Home from '@/components/pages/home';
import { projectConstants } from '@/consts';

export const metadata = projectConstants.metadata;

export default function HomePage() {
	return (
		<>
			<Home />
		</>
	);
}
