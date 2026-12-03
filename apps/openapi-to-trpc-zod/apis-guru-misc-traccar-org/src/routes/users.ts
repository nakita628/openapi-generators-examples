import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        administrator: z.boolean().exactOptional(),
        attributes: z.object({}).exactOptional(),
        coordinateFormat: z.string().exactOptional(),
        deviceLimit: z.int().exactOptional(),
        deviceReadonly: z.boolean().exactOptional(),
        disabled: z.boolean().exactOptional(),
        email: z.string().exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
          .exactOptional(),
        latitude: z.number().exactOptional(),
        limitCommands: z.boolean().exactOptional(),
        longitude: z.number().exactOptional(),
        map: z.string().exactOptional(),
        name: z.string().exactOptional(),
        password: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        poiLayer: z.string().exactOptional(),
        readonly: z.boolean().exactOptional(),
        twelveHourFormat: z.boolean().exactOptional(),
        userLimit: z.int().exactOptional(),
        zoom: z.int().exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
