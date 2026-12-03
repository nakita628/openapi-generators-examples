import { os } from '@orpc/server'
import * as z from 'zod'
import { ListControlsResponseSchema } from '../components'

export const getControlsControlType = os
  .route({
    method: 'GET',
    path: '/controls#controlType',
    description: ' Returns a list of controls from Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      controlType: z.enum(['Standard', 'Custom']),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]*$/)
        .min(1)
        .max(1000)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
  )
  .output(ListControlsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
