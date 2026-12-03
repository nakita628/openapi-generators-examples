import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
    )
    .output(ModelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModels: t.procedure
    .input(PostModelsSchema)
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModels: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(ModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelId: t.procedure
    .input(v.object({ modelId: v.string() }))
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelId: t.procedure
    .input(v.object({ modelId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelId: t.procedure
    .input(
      v.object({
        modelId: v.string(),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        fieldConfig: v.optional(
          v.record(
            v.string(),
            v.union([
              v.object({
                description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
                enum: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                        v.minCodePoints(1),
                        v.maxCodePoints(512),
                      ),
                    ),
                    v.minLength(1),
                    v.maxLength(500),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                maxLength: v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
                ),
                type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
              }),
              v.object({
                fields: v.record(
                  v.string(),
                  v.object({
                    description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
                    enum: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                            v.minCodePoints(1),
                            v.maxCodePoints(512),
                          ),
                        ),
                        v.minLength(1),
                        v.maxLength(500),
                        v.check((input) => new Set(input).size === input.length),
                      ),
                    ),
                    maxLength: v.optional(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
                    ),
                    type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
                  }),
                ),
                type: v.literal('lines'),
              }),
            ]),
          ),
        ),
        height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        postprocessConfig: v.optional(
          v.union([
            v.strictObject({ strategy: v.literal('BEST_FIRST') }),
            v.strictObject({
              parameters: v.object({
                collapse: v.optional(v.boolean()),
                n: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
              }),
              strategy: v.literal('BEST_N_PAGES'),
            }),
          ]),
        ),
        preprocessConfig: v.optional(
          v.strictObject({
            autoRotate: v.boolean(),
            imageQuality: v.picklist(['LOW', 'HIGH']),
            maxPages: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
          }),
        ),
        trainingId: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/))),
        ),
        width: v.optional(v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921))),
      }),
    )
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelIdDataBundles: t.procedure
    .input(
      v.object({
        modelId: v.string(),
        status: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(DataBundlesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelIdDataBundles: t.procedure
    .input(
      v.object({
        modelId: v.string(),
        datasetIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
            v.minLength(1),
          ),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdDataBundles: t.procedure
    .input(v.object({ modelId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(v.object({ dataBundleId: v.string(), modelId: v.string() }))
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(v.object({ dataBundleId: v.string(), modelId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(
      v.object({
        dataBundleId: v.string(),
        modelId: v.string(),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelIdTrainings: t.procedure
    .input(
      v.object({
        modelId: v.string(),
        status: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(TrainingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelIdTrainings: t.procedure
    .input(
      v.object({
        modelId: v.string(),
        dataBundleIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^las:model-data-bundle:[a-f0-9]{32}$/))),
            v.minLength(1),
          ),
        ),
        dataScientistAssistance: v.optional(v.boolean()),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        instanceType: v.optional(v.nullable(v.picklist(['small-gpu', 'medium-gpu', 'large-gpu']))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        warmStartConfig: v.optional(
          v.strictObject({
            trainingId: v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/)),
          }),
        ),
      }),
    )
    .output(TrainingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdTrainings: t.procedure
    .input(v.object({ modelId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdTrainingsTrainingId: t.procedure
    .input(v.object({ modelId: v.string(), trainingId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelIdTrainingsTrainingId: t.procedure
    .input(
      v.object({
        modelId: v.string(),
        trainingId: v.string(),
        deploymentEnvironmentId: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
              ),
            ),
          ),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        status: v.optional(v.literal('cancelled')),
      }),
    )
    .output(TrainingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
