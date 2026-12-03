import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { DescribeFleetAdvisorSchemasResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Filters: Schema.optionalKey(
            (() => {
              const M0 = FilterListSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  "<p> If you specify any of the following filters, the output includes information for only those schemas that meet the filter criteria:</p> <ul> <li> <p> <code>complexity</code> – The schema's complexity, for example <code>Simple</code>.</p> </li> <li> <p> <code>database-id</code> – The ID of the schema's database.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the schema's database.</p> </li> <li> <p> <code>database-name</code> – The name of the schema's database.</p> </li> <li> <p> <code>database-engine</code> – The name of the schema database's engine.</p> </li> <li> <p> <code>original-schema-name</code> – The name of the schema's database's main schema.</p> </li> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>15</code>.</p> </li> <li> <p> <code>schema-name</code> – The name of the schema.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the schema database's server.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-schemas --filter Name=\"schema-id\",Values=\"50\"</code> </p>",
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeFleetAdvisorSchemasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
