import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const vRouter = t.router({
  postVCustomPricesRules: t.procedure
    .input(
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        id: z.int().meta({ description: 'Price association ID' }),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCustomPricesRulesPriceAssociationId: t.procedure
    .input(z.object({ priceAssociationId: z.int().default(1) }))
    .output(
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        id: z.int().meta({ description: 'Price association ID' }),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVCustomPricesRulesPriceAssociationId: t.procedure
    .input(
      z.object({
        priceAssociationId: z.int().default(1),
        orderType: z.string().default('orderType').meta({ description: 'Order type' }),
        pricetable: z
          .string()
          .default('pricetable1')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('RR').meta({ description: 'Delivery location' }),
      }),
    )
    .output(
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        id: z.int().meta({ description: 'Price association ID' }),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVCustomPricesRulesPriceAssociationId: t.procedure
    .input(z.object({ priceAssociationId: z.int().default(1) }))
    .output(
      z
        .string()
        .default('Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCustomPricesSessionSchema: t.procedure
    .output(
      z
        .object({
          fields: z
            .array(
              z
                .object({
                  name: z.string().default('orderType').meta({ description: 'Criteria name' }),
                  type: z.string().default('string').meta({ description: 'Criteria type' }),
                })
                .default({ name: 'orderType', type: 'string' }),
            )
            .default([
              { name: 'orderType', type: 'string' },
              { name: 'state', type: 'string' },
            ])
            .meta({ description: 'Order Configuration criteria' }),
          useEmail: z
            .boolean()
            .default(true)
            .meta({
              description: "If the custom price should use the user's e-mail to validate it",
            })
            .exactOptional(),
        })
        .default({
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVCustomPricesSessionSchema: t.procedure
    .input(
      z
        .object({
          fields: z
            .array(
              z
                .object({
                  name: z.string().default('orderType').meta({ description: 'Criteria name' }),
                  type: z.string().default('string').meta({ description: 'Criteria type' }),
                })
                .default({ name: 'orderType', type: 'string' }),
            )
            .default([
              { name: 'orderType', type: 'string' },
              { name: 'state', type: 'string' },
            ])
            .meta({ description: 'Order Configuration criteria' }),
          useEmail: z
            .boolean()
            .default(true)
            .meta({
              description: "If the custom price should use the user's e-mail to validate it",
            })
            .exactOptional(),
        })
        .default({
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        }),
    )
    .output(
      z
        .object({
          fields: z
            .array(
              z
                .object({
                  name: z.string().default('orderType').meta({ description: 'Criteria name' }),
                  type: z.string().default('string').meta({ description: 'Criteria type' }),
                })
                .default({ name: 'orderType', type: 'string' }),
            )
            .default([
              { name: 'orderType', type: 'string' },
              { name: 'state', type: 'string' },
            ])
            .meta({ description: 'Order Configuration criteria' }),
          useEmail: z
            .boolean()
            .default(true)
            .meta({
              description: "If the custom price should use the user's e-mail to validate it",
            })
            .exactOptional(),
        })
        .default({
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
