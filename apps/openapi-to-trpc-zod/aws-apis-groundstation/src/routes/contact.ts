import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContactIdResponseSchema, DescribeContactResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const contactRouter = t.router({
  getContactContactId: t.procedure
    .input(
      z.object({
        contactId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactContactId: t.procedure
    .input(
      z.object({
        contactId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(ContactIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContact: t.procedure
    .input(
      z.object({
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End time of a contact in UTC.' }),
        groundStation: z
          .string()
          .regex(/^[ a-zA-Z0-9-._:=]{4,256}$/)
          .min(4)
          .max(500)
          .meta({ description: 'Name of a ground station.' }),
        missionProfileArn: z.string().meta({ description: 'ARN of a mission profile.' }),
        satelliteArn: z.string().meta({ description: 'ARN of a satellite' }),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start time of a contact in UTC.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a contact.' })
          .exactOptional(),
      }),
    )
    .output(ContactIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
