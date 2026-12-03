import { os } from '@orpc/server'
import * as z from 'zod'

export const getAowDate = os
  .route({
    method: 'GET',
    path: '/aowDate',
    tags: ['AOW date'],
    summary: 'Acquire the AOW date',
    description:
      '__Activity name:__ GetAowDateByDateOfBirth\n\nThis endpoint allows the user to acquire the AOW date of an employee.\n',
  })
  .input(z.object({ dateOfBirth: z.iso.date() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
