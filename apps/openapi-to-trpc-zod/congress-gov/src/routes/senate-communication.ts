import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SenateCommunicationTypeNumberSchema, SenateCommunicationsSchema } from '../components'

const t = initTRPC.create()

export const senateCommunicationRouter = t.router({
  getSenateCommunication: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(SenateCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSenateCommunicationCongress: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(SenateCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSenateCommunicationCongressCommunicationType: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        communicationType: z.enum(['ec', 'pm', 'pom']),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(SenateCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSenateCommunicationCongressCommunicationTypeCommunicationNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        communicationType: z.enum(['ec', 'pm', 'pom']),
        communicationNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(SenateCommunicationTypeNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
