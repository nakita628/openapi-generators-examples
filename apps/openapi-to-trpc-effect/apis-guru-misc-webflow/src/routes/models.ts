import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DataBundleSchema,
  DataBundlesSchema,
  EmptySchema,
  ModelSchema,
  ModelsSchema,
  PostModelsSchema,
  TrainingSchema,
  TrainingsSchema,
} from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModels: t.procedure
    .input(Schema.toStandardSchemaV1(PostModelsSchema))
    .output(Schema.toStandardSchemaV1(ModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModels: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String, body: EmptySchema })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String,
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          fieldConfig: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    ),
                  ),
                  enum: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(
                          /^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/,
                        ),
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 512, {
                          expected: 'a string of at most 512 characters',
                        }),
                      ),
                    ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
                  ),
                  maxLength: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(512),
                    ),
                  ),
                  type: Schema.Literals(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
                }),
                Schema.Struct({
                  fields: Schema.Record(
                    Schema.String,
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        ),
                      ),
                      enum: Schema.optionalKey(
                        Schema.Array(
                          Schema.String.check(
                            Schema.isPattern(
                              /^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/,
                            ),
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 512, {
                              expected: 'a string of at most 512 characters',
                            }),
                          ),
                        ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
                      ),
                      maxLength: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(512),
                        ),
                      ),
                      type: Schema.Literals([
                        'amount',
                        'date',
                        'digits',
                        'enum',
                        'numeric',
                        'string',
                      ]),
                    }),
                  ),
                  type: Schema.Literal('lines'),
                }),
              ]),
            ),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(97),
              Schema.isLessThanOrEqualTo(1921),
            ),
          ),
          metadata: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          postprocessConfig: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(Schema.Struct({ strategy: Schema.Literal('BEST_FIRST') }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['strategy'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  parameters: Schema.Struct({
                    collapse: Schema.optionalKey(Schema.Boolean),
                    n: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(3),
                    ),
                  }),
                  strategy: Schema.Literal('BEST_N_PAGES'),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['parameters', 'strategy'].includes(key)),
                ),
              ),
            ]),
          ),
          preprocessConfig: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                autoRotate: Schema.Boolean,
                imageQuality: Schema.Literals(['LOW', 'HIGH']),
                maxPages: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(3),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['autoRotate', 'imageQuality', 'maxPages'].includes(key),
                ),
              ),
            ),
          ),
          trainingId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
            ),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(97),
              Schema.isLessThanOrEqualTo(1921),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelIdDataBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String,
          status: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataBundlesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelIdDataBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String,
          datasetIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/))).check(
              Schema.isMinLength(1),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataBundleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdDataBundles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String, body: EmptySchema })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataBundleId: Schema.String, modelId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataBundleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataBundleId: Schema.String, modelId: Schema.String, body: EmptySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataBundleId: Schema.String,
          modelId: Schema.String,
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataBundleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelIdTrainings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String,
          status: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrainingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelIdTrainings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String,
          dataBundleIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^las:model-data-bundle:[a-f0-9]{32}$/)),
            ).check(Schema.isMinLength(1)),
          ),
          dataScientistAssistance: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          instanceType: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['small-gpu', 'medium-gpu', 'large-gpu'])),
          ),
          metadata: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          warmStartConfig: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                trainingId: Schema.String.check(
                  Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['trainingId'].includes(key)),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrainingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdTrainings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String, body: EmptySchema })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdTrainingsTrainingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ modelId: Schema.String, trainingId: Schema.String, body: EmptySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelIdTrainingsTrainingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String,
          trainingId: Schema.String,
          deploymentEnvironmentId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
                ),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          metadata: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.Literal('cancelled')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrainingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
