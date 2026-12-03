import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const serviceDependenciesRouter = t.router({
  postServiceDependenciesAssociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the dependent service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the supporting service.',
                  }),
                ),
              }),
            ).annotate({ description: 'List of all service dependencies to be created.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the technical service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the technical service.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: "List of all the technical service's dependencies" }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDependenciesBusinessServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description: 'The reference to the service that supports the Business Service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the Business Service.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: "List of all the Business Service's dependencies." }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceDependenciesDisassociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the dependent service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the supporting service.',
                  }),
                ),
              }),
            ).annotate({ description: 'List of all service dependencies to be deleted.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the technical service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the technical service.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: "List of all the technical service's dependencies" }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDependenciesTechnicalServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relationships: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                supporting_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that supports the technical service.',
                  }),
                ),
                dependent_service: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }).annotate({
                    description:
                      'The reference to the service that is dependent on the technical service.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: "List of all the technical service's dependencies" }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
