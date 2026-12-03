import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
} from '../components'

export const postV0DataPath = os
  .route({
    method: 'POST',
    path: '/v0/data/{path}',
    tags: ['Data API'],
    summary: 'Get a document (with webhook)',
    description:
      'The example given here assumes you have created a policy (with `PUT /v1/policies/{path}`), such as:\n\n  ```yaml\n  package opa.examples\n  import input.example.flag\n  allow_request { flag == true }\n  ```\n\nThe server will return a *not found* (404) response if the requested document is missing or undefined.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      path: v.string(),
      pretty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      _200ResultSchema,
      _200ProvenanceSchema,
      _200MetricsSchema,
      _200ExplanationsSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
