import {getSession} from '@/lib/auth';import {ok,fail} from '@/lib/http';export async function GET(){const s=await getSession();return s?ok({email:s.email}):fail('Not signed in',401)}
