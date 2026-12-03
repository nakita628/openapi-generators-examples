import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContactStatusSchema, ListContactsResponseSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  postContacts: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End time of a contact in UTC.' }),
        groundStation: z
          .string()
          .regex(/^[ a-zA-Z0-9-._:=]{4,256}$/)
          .min(4)
          .max(500)
          .meta({ description: 'Name of a ground station.' })
          .exactOptional(),
        missionProfileArn: z
          .string()
          .meta({ description: 'ARN of a mission profile.' })
          .exactOptional(),
        satelliteArn: z.string().meta({ description: 'ARN of a satellite.' }).exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start time of a contact in UTC.' }),
        statusList: z
          .array(ContactStatusSchema)
          .min(0)
          .max(500)
          .meta({ description: 'Status of a contact reservation.' }),
      }),
    )
    .output(ListContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
