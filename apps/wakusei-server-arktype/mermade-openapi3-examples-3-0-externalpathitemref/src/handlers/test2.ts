import { os } from '@orpc/server'

export const getTest2 = os.route({ method: 'GET', path: '/test2' }).handler(async ({ input }) => { throw new Error('Not implemented') })
