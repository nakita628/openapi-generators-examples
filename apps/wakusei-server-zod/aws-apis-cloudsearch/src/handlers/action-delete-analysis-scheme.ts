import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteAnalysisScheme = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAnalysisScheme',
    description:
      'Deletes an analysis scheme. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/[a-z][a-z0-9\-]+/)
        .min(3)
        .max(28)
        .meta({
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      AnalysisSchemeName: z
        .string()
        .regex(/[a-z][a-z0-9_]*/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
        }),
      Action: z.literal('DeleteAnalysisScheme'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteAnalysisScheme = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteAnalysisScheme',
    description:
      'Deletes an analysis scheme. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteAnalysisScheme'), Version: z.literal('2013-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
