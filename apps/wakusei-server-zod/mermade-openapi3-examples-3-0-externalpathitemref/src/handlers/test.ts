import { os } from '@orpc/server'

export const getTest = os.route({ method: 'GET', path: '/test' }).handler(async ({ input }) => { throw new Error('Not implemented') })
