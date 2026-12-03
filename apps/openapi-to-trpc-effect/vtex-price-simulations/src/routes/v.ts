import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const vRouter = t.router({
  postVCustomPricesRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: "User's email",
          }),
          orderType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Order type',
          }),
          pricetable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Name of the Price Table associated with the scenario',
          }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: "User's email",
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Price association ID' }),
          orderType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Order type',
          }),
          pricetable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Name of the Price Table associated with the scenario',
          }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCustomPricesRulesPriceAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: "User's email",
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Price association ID' }),
          orderType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Order type',
          }),
          pricetable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Name of the Price Table associated with the scenario',
          }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVCustomPricesRulesPriceAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          orderType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('orderType')),
          ).annotate({ description: 'Order type' }),
          pricetable: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('pricetable1')),
          ).annotate({ description: 'Name of the Price Table associated with the scenario' }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('RR'))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: "User's email",
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Price association ID' }),
          orderType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Order type',
          }),
          pricetable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Name of the Price Table associated with the scenario',
          }),
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Delivery location',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVCustomPricesRulesPriceAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceAssociationId: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.pipe(
          Schema.withDecodingDefault(
            Effect.succeed(
              'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCustomPricesSessionSchema: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Array(
            Schema.Struct({
              name: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('orderType')),
              ).annotate({ description: 'Criteria name' }),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('string')),
              ).annotate({ description: 'Criteria type' }),
            }).pipe(
              Schema.withDecodingDefault(Effect.succeed({ name: 'orderType', type: 'string' })),
            ),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed([
                  { name: 'orderType', type: 'string' },
                  { name: 'state', type: 'string' },
                ]),
              ),
            )
            .annotate({ description: 'Order Configuration criteria' }),
          useEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: "If the custom price should use the user's e-mail to validate it",
          }),
        }).pipe(
          Schema.withDecodingDefault(
            Effect.succeed({
              fields: [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
              useEmail: true,
            }),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVCustomPricesSessionSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Array(
            Schema.Struct({
              name: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('orderType')),
              ).annotate({ description: 'Criteria name' }),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('string')),
              ).annotate({ description: 'Criteria type' }),
            }).pipe(
              Schema.withDecodingDefault(Effect.succeed({ name: 'orderType', type: 'string' })),
            ),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed([
                  { name: 'orderType', type: 'string' },
                  { name: 'state', type: 'string' },
                ]),
              ),
            )
            .annotate({ description: 'Order Configuration criteria' }),
          useEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: "If the custom price should use the user's e-mail to validate it",
          }),
        }).pipe(
          Schema.withDecodingDefault(
            Effect.succeed({
              fields: [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
              useEmail: true,
            }),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Array(
            Schema.Struct({
              name: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('orderType')),
              ).annotate({ description: 'Criteria name' }),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('string')),
              ).annotate({ description: 'Criteria type' }),
            }).pipe(
              Schema.withDecodingDefault(Effect.succeed({ name: 'orderType', type: 'string' })),
            ),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed([
                  { name: 'orderType', type: 'string' },
                  { name: 'state', type: 'string' },
                ]),
              ),
            )
            .annotate({ description: 'Order Configuration criteria' }),
          useEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: "If the custom price should use the user's e-mail to validate it",
          }),
        }).pipe(
          Schema.withDecodingDefault(
            Effect.succeed({
              fields: [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
              useEmail: true,
            }),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
