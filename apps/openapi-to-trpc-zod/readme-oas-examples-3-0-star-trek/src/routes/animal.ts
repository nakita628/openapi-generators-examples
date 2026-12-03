import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnimalBaseResponseSchema, AnimalFullResponseSchema } from '../components'

const t = initTRPC.create()

export const animalRouter = t.router({
  getAnimal: t.procedure
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(AnimalFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimalSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(AnimalBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnimalSearch: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().exactOptional(),
        pageSize: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(AnimalBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
