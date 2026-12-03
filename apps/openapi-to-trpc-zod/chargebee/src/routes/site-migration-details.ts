import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SiteMigrationDetailSchema } from '../components'

const t = initTRPC.create()

export const siteMigrationDetailsRouter = t.router({
  getSiteMigrationDetails: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        entity_id_at_other_site: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        other_site_name: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['acme-test'], deprecated: false })
          .exactOptional(),
        entity_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['8axqwer7as'], deprecated: false })
          .exactOptional(),
        entity_type: z
          .object({
            is: z
              .enum(['customer', 'subscription', 'invoice', 'credit_note', 'transaction', 'order'])
              .meta({
                description:
                  '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['customer', 'subscription', 'invoice', 'credit_note', 'transaction', 'order'])
              .meta({
                description:
                  '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['customer', 'subscription', 'invoice', 'credit_note', 'transaction', 'order'])
              .meta({
                description:
                  '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['customer', 'subscription', 'invoice', 'credit_note', 'transaction', 'order'])
              .meta({
                description:
                  '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['customer'], deprecated: false })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['moved_in', 'moved_out', 'moving_out'])
              .meta({
                description:
                  '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['moved_in', 'moved_out', 'moving_out'])
              .meta({
                description:
                  '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['moved_in', 'moved_out', 'moving_out'])
              .meta({
                description:
                  '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['moved_in', 'moved_out', 'moving_out'])
              .meta({
                description:
                  '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['MOVED_OUT'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  site_migration_detail: SiteMigrationDetailSchema.meta({
                    description: 'Resource object representing site_migration_detail',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
