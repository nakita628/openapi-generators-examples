import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: TypesIdSchema,
        keep_alive: TypesDurationSchema.default('5d').exactOptional(),
        wait_for_completion_timeout: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(EqlTypesEqlSearchResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEqlSearchId: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEqlSearchStatusId: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(
      z.object({
        id: TypesIdSchema.meta({ description: 'Identifier for the search.' }),
        is_partial: z
          .boolean()
          .meta({
            description:
              'If true, the search request is still executing. If false, the search is completed.',
          }),
        is_running: z
          .boolean()
          .meta({
            description:
              'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
          }),
        start_time_in_millis: TypesEpochTimeUnitMillisSchema.meta({
          description:
            'For a running search shows a timestamp when the eql search started, in milliseconds since the Unix epoch.',
        }).exactOptional(),
        expiration_time_in_millis: TypesEpochTimeUnitMillisSchema.meta({
          description:
            'Shows a timestamp when the eql search will be expired, in milliseconds since the Unix epoch. When this time is reached, the search and its results are deleted, even if the search is still ongoing.',
        }).exactOptional(),
        completion_status: z
          .number()
          .meta({
            description:
              'For a completed search shows the http status code of the completed search.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
