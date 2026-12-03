import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EqlTypesEqlSearchResponseBaseSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIdSchema,
} from '../components'

const t = initTRPC.create()

export const eqlRouter = t.router({
  getEqlSearchId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEqlSearchId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEqlSearchStatusId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(
      v.object({
        id: v.pipe(TypesIdSchema, v.description('Identifier for the search.')),
        is_partial: v.pipe(
          v.boolean(),
          v.description(
            'If true, the search request is still executing. If false, the search is completed.',
          ),
        ),
        is_running: v.pipe(
          v.boolean(),
          v.description(
            'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
          ),
        ),
        start_time_in_millis: v.optional(
          v.pipe(
            TypesEpochTimeUnitMillisSchema,
            v.description(
              'For a running search shows a timestamp when the eql search started, in milliseconds since the Unix epoch.',
            ),
          ),
        ),
        expiration_time_in_millis: v.optional(
          v.pipe(
            TypesEpochTimeUnitMillisSchema,
            v.description(
              'Shows a timestamp when the eql search will be expired, in milliseconds since the Unix epoch. When this time is reached, the search and its results are deleted, even if the search is still ongoing.',
            ),
          ),
        ),
        completion_status: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'For a completed search shows the http status code of the completed search.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
