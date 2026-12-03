import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeContactResponseSchema,
  ReferenceSchema,
  UpdateContactResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContactsInstanceIdContactId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(DescribeContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsInstanceIdContactId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
            v.description('The name of the contact.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
            v.description('The description of the contact.'),
          ),
        ),
        References: v.optional(
          v.pipe(
            v.record(v.string(), ReferenceSchema),
            v.description(
              'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
            ),
          ),
        ),
      }),
    )
    .output(UpdateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
