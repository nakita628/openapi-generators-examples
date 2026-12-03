import { os } from '@orpc/server'

export const postPost = os.route({ method: 'POST', path: '/post' }).handler(async ({ input }) => { throw new Error('Not implemented') })
