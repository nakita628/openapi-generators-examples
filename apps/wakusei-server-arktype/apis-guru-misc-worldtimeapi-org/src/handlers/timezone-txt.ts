import { os } from '@orpc/server'

export const getTimezoneTxt = os
  .route({ method: 'GET', path: '/timezone.txt', summary: 'a listing of all timezones.' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
