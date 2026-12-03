import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchGetCustomDataIdentifiersResponseSchema,
  CreateCustomDataIdentifierResponseSchema,
  DeleteCustomDataIdentifierResponseSchema,
  GetCustomDataIdentifierResponseSchema,
  ListCustomDataIdentifiersResponseSchema,
  SeverityLevelSchema,
  StringSchema,
  TestCustomDataIdentifierResponseSchema,
} from '../components'

export const postCustomDataIdentifiersGet = os
  .route({
    method: 'POST',
    path: '/custom-data-identifiers/get',
    description: 'Retrieves information about one or more custom data identifiers.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ids: z
        .array(StringSchema)
        .meta({
          description:
            'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
        })
        .exactOptional(),
    }),
  )
  .output(BatchGetCustomDataIdentifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomDataIdentifiers = os
  .route({
    method: 'POST',
    path: '/custom-data-identifiers',
    description:
      'Creates and defines the criteria and other settings for a custom data identifier.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clientToken: z
        .string()
        .meta({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        })
        .exactOptional(),
      ignoreWords: z
        .array(StringSchema)
        .meta({
          description:
            'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        })
        .exactOptional(),
      keywords: z
        .array(StringSchema)
        .meta({
          description:
            "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        })
        .exactOptional(),
      maximumMatchDistance: z
        .int()
        .meta({
          description:
            'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
      regex: z
        .string()
        .meta({
          description:
            'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
        }),
      severityLevels: z
        .array(SeverityLevelSchema)
        .meta({
          description:
            "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
        })
        .exactOptional(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateCustomDataIdentifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomDataIdentifiersId = os
  .route({
    method: 'GET',
    path: '/custom-data-identifiers/{id}',
    description: 'Retrieves the criteria and other settings for a custom data identifier.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(GetCustomDataIdentifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomDataIdentifiersId = os
  .route({
    method: 'DELETE',
    path: '/custom-data-identifiers/{id}',
    description: 'Soft deletes a custom data identifier.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(DeleteCustomDataIdentifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomDataIdentifiersList = os
  .route({
    method: 'POST',
    path: '/custom-data-identifiers/list',
    description:
      'Retrieves a subset of information about all the custom data identifiers for an account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListCustomDataIdentifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomDataIdentifiersTest = os
  .route({
    method: 'POST',
    path: '/custom-data-identifiers/test',
    description: 'Tests a custom data identifier.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ignoreWords: z
        .array(StringSchema)
        .meta({
          description:
            'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        })
        .exactOptional(),
      keywords: z
        .array(StringSchema)
        .meta({
          description:
            "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        })
        .exactOptional(),
      maximumMatchDistance: z
        .int()
        .meta({
          description:
            'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        })
        .exactOptional(),
      regex: z
        .string()
        .meta({
          description:
            'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
        }),
      sampleText: z
        .string()
        .meta({
          description:
            'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
        }),
    }),
  )
  .output(TestCustomDataIdentifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
