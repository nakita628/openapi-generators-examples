import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponseExternalUnifiedEventSchema,
  VisibleExternalEventTypeNamesSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEventOccurrences202609: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        eventType: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        objectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        'objectProperty.{propname}': z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        objectType: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        occurredAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        occurredBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        'property.{propname}': z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseExternalUnifiedEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventOccurrences202609EventTypes: t.procedure
    .output(VisibleExternalEventTypeNamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
