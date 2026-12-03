import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListTypeRegistrations = os
  .route({
    method: 'GET',
    path: '/#Action=ListTypeRegistrations',
    description: 'Returns a list of registration tokens for the specified extension(s).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
      TypeName: z
        .string()
        .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .min(10)
        .max(204)
        .exactOptional(),
      TypeArn: z
        .string()
        .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .max(1024)
        .exactOptional(),
      RegistrationStatusFilter: z.enum(['COMPLETE', 'IN_PROGRESS', 'FAILED']).exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('ListTypeRegistrations'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListTypeRegistrations = os
  .route({
    method: 'POST',
    path: '/#Action=ListTypeRegistrations',
    description: 'Returns a list of registration tokens for the specified extension(s).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListTypeRegistrations'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
