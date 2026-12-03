import { os } from '@orpc/server'
import * as v from 'valibot'
import { AMLSchema } from '../components'

export const getAml = os
  .route({
    method: 'GET',
    path: '/aml',
    tags: ['AML'],
    summary: 'Search PEP/Sanctions/Adverse Media lists',
    description:
      'Search multiple PEP/Sanctions/Adverse Media lists with first and last name to find any blocklisted identities.\nPerforms a fuzzy search including soundex. Not all fields are guaranteed to be filled.\n',
    successDescription:
      'An array of objects representing hits, or an empty array if none are found.',
  })
  .input(
    v.object({
      firstName: v.string(),
      lastName: v.string(),
      dob: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  )
  .output(v.array(AMLSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
