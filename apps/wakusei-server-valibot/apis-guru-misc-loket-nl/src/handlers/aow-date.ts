import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAowDate = os
  .route({
    method: 'GET',
    path: '/aowDate',
    tags: ['AOW date'],
    summary: 'Acquire the AOW date',
    description:
      '__Activity name:__ GetAowDateByDateOfBirth\n\nThis endpoint allows the user to acquire the AOW date of an employee.\n',
  })
  .input(
    v.object({
      dateOfBirth: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
