import { os } from '@orpc/server'
import * as v from 'valibot'

export const putArchiveRule = os
  .route({
    method: 'PUT',
    path: '/archive-rule',
    description:
      'Retroactively applies the archive rule to existing findings that meet the archive rule criteria.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      analyzerArn: v.pipe(
        v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
        v.description('The Amazon resource name (ARN) of the analyzer.'),
      ),
      ruleName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The name of the rule to apply.'),
      ),
      clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
