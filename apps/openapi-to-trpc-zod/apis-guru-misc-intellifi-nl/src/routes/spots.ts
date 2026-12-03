import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  IsOnlineSchema,
  RequestCounterSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SerialNumberSchema,
  SpotGetSchema,
  SpotSetCreateSchema,
  SpotSetSchema,
  SpotUpdateSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const spotsRouter = t.router({
  getSpots: t.procedure
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        is_online: IsOnlineSchema.exactOptional(),
        request_counter: RequestCounterSchema.exactOptional(),
        serial_number: SerialNumberSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(SpotGetSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SpotGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsId: t.procedure
    .input(z.object({ id: z.string(), body: SpotUpdateSchema }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsIdSets: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SpotSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpotsIdSets: t.procedure
    .input(z.object({ id: z.string(), body: SpotSetCreateSchema }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsIdSetsSetId: t.procedure
    .input(z.object({ id: z.string(), setId: z.string() }))
    .output(SpotSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsIdSetsSetId: t.procedure
    .input(
      z.object({
        id: z.string(),
        setId: z.string(),
        delete: z
          .boolean()
          .meta({
            description:
              'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
          })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
