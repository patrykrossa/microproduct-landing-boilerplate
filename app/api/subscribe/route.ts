import MailerLite from '@mailerlite/mailerlite-nodejs';
import { NextResponse } from 'next/server';

interface SubscribeRequestBody {
	email: string;
}

export async function POST(req: Request) {
	try {
		const body: SubscribeRequestBody = await req.json();
		const { email } = body;

		if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return NextResponse.json(
				{ error: 'Invalid email address' },
				{ status: 400 }
			);
		}

		const apiKey = process.env.MAILERLITE_API_KEY;
		if (!apiKey) {
			return NextResponse.json(
				{ error: 'Server misconfiguration' },
				{ status: 500 }
			);
		}
		const mailerlite = new MailerLite({
			api_key: process.env.MAILERLITE_API_KEY || '',
		});

		const response = await mailerlite.subscribers.createOrUpdate({ email });

		if (![200, 201].includes(response.status)) {
			return NextResponse.json(
				{ error: 'Failed to subscribe' },
				{ status: response.status }
			);
		}

		return NextResponse.json({ success: true }, { status: 200 });
	} catch (err: any) {
		return NextResponse.json(
			{ error: 'Internal server error', details: err?.message },
			{ status: 500 }
		);
	}
}
