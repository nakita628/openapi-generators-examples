import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ExportSchema,
  ImageCreateSummarySchema,
  ImageFileCreateEntrySchema,
  ImageIdCreateEntrySchema,
  ImagePerformanceSchema,
  ImagePredictionSchema,
  ImageRegionCreateEntrySchema,
  ImageRegionCreateSummarySchema,
  ImageRegionProposalSchema,
  ImageSchema,
  ImageTagCreateEntrySchema,
  ImageTagCreateSummarySchema,
  ImageUrlCreateEntrySchema,
  IterationPerformanceSchema,
  IterationSchema,
  PredictionQueryResultSchema,
  PredictionQueryTagSchema,
  ProjectExportSchema,
  ProjectSchema,
  ProjectSettingsSchema,
  SuggestedTagAndRegionQuerySchema,
  SuggestedTagAndRegionSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          description: Schema.optionalKey(Schema.String),
          domainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          classificationType: Schema.optionalKey(Schema.Literals(['Multiclass', 'Multilabel'])),
          targetExportPlatforms: Schema.optionalKey(
            Schema.Array(Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsImport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Gets the date this project was created.', readOnly: true }),
          ),
          description: Schema.NullOr(Schema.String).annotate({
            description: 'Gets or sets the description of the project.',
            readOnly: false,
          }),
          drModeEnabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Gets the project id.',
              readOnly: true,
            }),
          ),
          lastModified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Gets the date this project was last modified.',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({
            description: 'Gets or sets the name of the project.',
            readOnly: false,
          }),
          settings: ProjectSettingsSchema,
          status: Schema.optionalKey(
            Schema.Literals(['Succeeded', 'Importing', 'Failed']).annotate({
              description: 'Gets the status of the project.',
              readOnly: false,
            }),
          ),
          thumbnailUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Gets the thumbnail url representing the image.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ProjectExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(20),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageCreateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          imageIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(256),
            ),
          ),
          allImages: Schema.optionalKey(Schema.Boolean),
          allIterations: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          images: Schema.optionalKey(
            Schema.Array(ImageFileCreateEntrySchema).annotate({ readOnly: false }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageCreateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          imageIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(256),
            ),
          ),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesPredictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          images: Schema.optionalKey(
            Schema.Array(ImageIdCreateEntrySchema).annotate({ readOnly: false }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageCreateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          regions: Schema.optionalKey(
            Schema.Array(ImageRegionCreateEntrySchema).annotate({ readOnly: false }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageRegionCreateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImagesRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          regionIds: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(64),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesSuggested: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Continuation Id for database pagination. Initially null but later used to paginate.',
              readOnly: false,
            }),
          ),
          maxCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Maximum number of results you want to be returned in the response.',
              readOnly: false,
            }),
          ),
          session: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'SessionId for database query. Initially set to null but later used to paginate.',
              readOnly: false,
            }),
          ),
          sortBy: Schema.optionalKey(
            Schema.Literals(['UncertaintyAscending', 'UncertaintyDescending']).annotate({
              description: 'OrderBy. Ordering mechanism for your results.',
              readOnly: false,
            }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Existing TagIds in project to filter suggested tags on.',
              readOnly: false,
            }),
          ),
          threshold: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Confidence threshold to filter suggested tags on.',
              readOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuggestedTagAndRegionQuerySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesSuggestedCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Existing TagIds in project to get suggested tags count for.',
              readOnly: false,
            }),
          ),
          threshold: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Confidence threshold to filter suggested tags on.',
              readOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesTagged: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(20),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['Newest', 'Oldest'])),
          take: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(256),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesTaggedCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tagIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tags: Schema.optionalKey(
            Schema.Array(ImageTagCreateEntrySchema).annotate({
              description: 'Image Tag entries to include in this batch.',
              readOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageTagCreateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImagesTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          imageIds: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(64),
          ),
          tagIds: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(20),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesUntagged: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          orderBy: Schema.optionalKey(Schema.Literals(['Newest', 'Oldest'])),
          take: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(256),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesUntaggedCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesUrls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          images: Schema.optionalKey(
            Schema.Array(ImageUrlCreateEntrySchema).annotate({ readOnly: false }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageCreateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesImageIdRegionproposals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          imageId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageRegionProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterations: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IterationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IterationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdIterationsIterationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdIterationsIterationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          classificationType: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['Multiclass', 'Multilabel'])).annotate({
              description: 'Gets the classification type of the project.',
              readOnly: true,
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Gets the time this iteration was completed.',
              readOnly: true,
            }),
          ),
          domainId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Get or sets a guid of the domain the iteration has been trained on.',
              readOnly: true,
            }),
          ),
          exportable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the iteration can be exported to another format for download.',
              readOnly: true,
            }),
          ),
          exportableTo: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
            ).annotate({
              description: 'A set of platforms this iteration can export to.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Gets the id of the iteration.',
              readOnly: true,
            }),
          ),
          lastModified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Gets the time this iteration was last modified.',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({
            description: 'Gets or sets the name of the iteration.',
            readOnly: false,
          }),
          originalPublishResourceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource Provider Id this iteration was originally published to.',
              readOnly: true,
            }),
          ),
          publishName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the published model.', readOnly: true }),
          ),
          reservedBudgetInHours: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets the reserved advanced training budget for the iteration.',
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Gets the current iteration status.',
              readOnly: true,
            }),
          ),
          trainedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Gets the time this iteration was last modified.',
              readOnly: true,
            }),
          ),
          trainingTimeInMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets the training time for the iteration.',
              readOnly: true,
            }),
          ),
          trainingType: Schema.optionalKey(
            Schema.Literals(['Regular', 'Advanced']).annotate({
              description: 'Gets the training type of the iteration.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IterationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdIterationsIterationIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          platform: Schema.Literals(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
          flavor: Schema.optionalKey(
            Schema.Literals([
              'Linux',
              'Windows',
              'ONNX10',
              'ONNX12',
              'ARM',
              'TensorFlowNormal',
              'TensorFlowLite',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          threshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          overlapThreshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IterationPerformanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformanceImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(20),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['Newest', 'Oldest'])),
          take: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(256),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImagePerformanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformanceImagesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          tagIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdIterationsIterationIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          publishName: Schema.String,
          predictionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdIterationsIterationIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdPredictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(64),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPredictionsQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          application: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
          continuation: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
          endTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: false }),
          ),
          iterationId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({ readOnly: false }),
          ),
          maxCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ readOnly: false }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals(['Newest', 'Oldest', 'Suggested']).annotate({ readOnly: false }),
          ),
          session: Schema.optionalKey(Schema.String.annotate({ readOnly: false })),
          startTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: false }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(PredictionQueryTagSchema).annotate({ readOnly: false }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PredictionQueryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdQuicktestImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          store: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdQuicktestUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          store: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          url: Schema.String.annotate({ description: 'Url of the image.', readOnly: false }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagePredictionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          name: Schema.String,
          description: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['Regular', 'Negative'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          tagId: Schema.String.check(Schema.isUUID()),
          description: Schema.NullOr(Schema.String).annotate({
            description: 'Gets or sets the description of the tag.',
            readOnly: false,
          }),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Gets the Tag ID.',
              readOnly: true,
            }),
          ),
          imageCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets the number of images with this tag.',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({
            description: 'Gets or sets the name of the tag.',
            readOnly: false,
          }),
          type: Schema.Literals(['Regular', 'Negative']).annotate({
            description: 'Gets or sets the type of the tag.',
            readOnly: false,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTagsandregionsSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          iterationId: Schema.String.check(Schema.isUUID()),
          imageIds: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(0),
            Schema.isMaxLength(64),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SuggestedTagAndRegionSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTrain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          trainingType: Schema.optionalKey(Schema.Literals(['Regular', 'Advanced'])),
          reservedBudgetInHours: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          forceTrain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          notificationEmailAddress: Schema.optionalKey(Schema.String),
          selectedTags: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'List of tags selected for this training session, other tags in the project will be ignored.',
              readOnly: false,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IterationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
