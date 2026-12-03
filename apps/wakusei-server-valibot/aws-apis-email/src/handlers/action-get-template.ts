import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=GetTemplate',
    description:
      '<p>Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TemplateName: v.string(),
      Action: v.literal('GetTemplate'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=GetTemplate',
    description:
      '<p>Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
