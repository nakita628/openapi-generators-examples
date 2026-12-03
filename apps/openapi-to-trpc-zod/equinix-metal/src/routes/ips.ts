import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FindIPAddressById200ResponseSchema,
  FindIPAvailabilitiesCidrParameterSchema,
  IPAvailabilitiesListSchema,
} from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIpsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FindIPAddressById200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        details: z.string().exactOptional(),
        customdata: z.object({}).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FindIPAddressById200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsIdAvailable: t.procedure
    .input(z.object({ id: z.uuid(), cidr: FindIPAvailabilitiesCidrParameterSchema }))
    .output(IPAvailabilitiesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsIdCustomdata: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
