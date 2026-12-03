import { os } from '@orpc/server'
import * as z from 'zod'

export const putArchiveRule = os
  .route({
    method: 'PUT',
    path: '/archive-rule',
    description:
      'Retroactively applies the archive rule to existing findings that meet the archive rule criteria.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      analyzerArn: z
        .string()
        .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .meta({ description: 'The Amazon resource name (ARN) of the analyzer.' }),
      ruleName: z
        .string()
        .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the rule to apply.' }),
      clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
