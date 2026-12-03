import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeContactResponseSchema,
  ReferenceSchema,
  UpdateContactResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContactsInstanceIdContactId: t.procedure
    .input(
      z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
    )
    .output(DescribeContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsInstanceIdContactId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactId: z.string().min(1).max(256),
        Name: z
          .string()
          .min(0)
          .max(512)
          .meta({ description: 'The name of the contact.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(4096)
          .meta({ description: 'The description of the contact.' })
          .exactOptional(),
        References: z
          .record(z.string(), ReferenceSchema)
          .meta({
            description:
              'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
