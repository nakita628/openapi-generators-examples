import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HouseCommunicationTypeNumberSchema, HouseCommunicationsSchema } from '../components'

const t = initTRPC.create()

export const houseCommunicationRouter = t.router({
  getHouseCommunication: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseCommunicationCongress: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseCommunicationCongressCommunicationType: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        communicationType: z.enum(['ec', 'ml', 'pm', 'pt']),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseCommunicationCongressCommunicationTypeCommunicationNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        communicationType: z.enum(['ec', 'ml', 'pm', 'pt']),
        communicationNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(HouseCommunicationTypeNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
