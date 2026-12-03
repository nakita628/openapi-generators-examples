import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeleteThingShadowResponseSchema,
  GetThingShadowResponseSchema,
  UpdateThingShadowResponseSchema,
} from '../components'

const t = initTRPC.create()

export const thingsRouter = t.router({
  getThingsThingNameShadow: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(GetThingShadowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingsThingNameShadow: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
        payload: z.string().meta({ description: 'The state information, in JSON format.' }),
      }),
    )
    .output(UpdateThingShadowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingsThingNameShadow: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteThingShadowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
