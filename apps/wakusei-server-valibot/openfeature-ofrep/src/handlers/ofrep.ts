import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BulkEvaluationSuccessSchema,
  ContextSchema,
  ServerEvaluationSuccessSchema,
} from '../components'

export const postOfrepV1EvaluateFlagsKey = os
  .route({
    method: 'POST',
    path: '/ofrep/v1/evaluate/flags/{key}',
    tags: ['OFREP Core'],
    summary: 'Evaluate A Single Feature Flag',
    description:
      'Evaluates a single feature flag by its key. This endpoint is used by **server-side providers** \nfor dynamic context evaluation, where each evaluation request includes the evaluation context.\n\nThe endpoint returns the evaluated flag value along with metadata including the evaluation \nreason, variant, and any flag-specific metadata. The flag value can be one of several types: \nboolean, string, integer, float, object, or a code default (indicating the provider should \nuse the code default value).\n\n**Use Case**: Server-side applications where evaluation context may change between requests \nand real-time targeting decisions are required.\n',
    successDescription:
      'Successful flag evaluation. Returns the evaluated flag value with metadata.',
  })
  .input(v.object({ key: v.string(), context: ContextSchema }))
  .output(ServerEvaluationSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfrepV1EvaluateFlags = os
  .route({
    method: 'POST',
    path: '/ofrep/v1/evaluate/flags',
    tags: ['OFREP Core'],
    summary: 'Bulk Evaluate All Feature Flags',
    description:
      "Evaluates all feature flags in a single request using a static context. This endpoint is \nused by **client-side providers** for static context evaluation, where all flags are evaluated \nonce and then cached locally for subsequent use.\n\nThe endpoint returns an array of all flag evaluations, where each flag can be either a \nsuccessful evaluation or an evaluation failure. The response includes an ETag header for \ncache validation, allowing clients to use the `If-None-Match` header to avoid unnecessary \nre-evaluation when flags haven't changed.\n",
    successDescription: 'Successful bulk evaluation.',
  })
  .input(
    v.object({
      flagConfigEtag: v.optional(v.string()),
      flagConfigLastModified: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ]),
      ),
      context: ContextSchema,
    }),
  )
  .output(BulkEvaluationSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
