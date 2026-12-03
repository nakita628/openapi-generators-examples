import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getProjects: t.procedure.output(z.array(ProjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjects: t.procedure
    .input(
      z.object({
        name: z.string(),
        description: z.string().exactOptional(),
        domainId: z.uuid().exactOptional(),
        classificationType: z.enum(['Multiclass', 'Multilabel']).exactOptional(),
        targetExportPlatforms: z
          .array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']))
          .exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsImport: t.procedure
    .input(z.object({ token: z.string() }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure.input(z.object({ projectId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProjectsProjectId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Gets the date this project was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the description of the project.', readOnly: false }),
        drModeEnabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
            readOnly: true,
          })
          .exactOptional(),
        id: z.uuid().meta({ description: 'Gets the project id.', readOnly: true }).exactOptional(),
        lastModified: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Gets the date this project was last modified.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Gets or sets the name of the project.', readOnly: false }),
        settings: ProjectSettingsSchema,
        status: z
          .enum(['Succeeded', 'Importing', 'Failed'])
          .meta({ description: 'Gets the status of the project.', readOnly: false })
          .exactOptional(),
        thumbnailUri: z
          .string()
          .meta({ description: 'Gets the thumbnail url representing the image.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdExport: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .output(ProjectExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImages: t.procedure
    .input(
      z.object({ projectId: z.uuid(), tagIds: z.array(z.uuid()).min(0).max(20).exactOptional() }),
    )
    .output(ImageCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImages: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        imageIds: z.array(z.uuid()).min(0).max(256).exactOptional(),
        allImages: z.boolean().exactOptional(),
        allIterations: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesFiles: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        images: z.array(ImageFileCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
        tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
      }),
    )
    .output(ImageCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        imageIds: z.array(z.uuid()).min(0).max(256).exactOptional(),
        iterationId: z.uuid().exactOptional(),
      }),
    )
    .output(z.array(ImageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesPredictions: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        images: z.array(ImageIdCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
        tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
      }),
    )
    .output(ImageCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesRegions: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        regions: z.array(ImageRegionCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
      }),
    )
    .output(ImageRegionCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImagesRegions: t.procedure
    .input(z.object({ projectId: z.uuid(), regionIds: z.array(z.uuid()).min(0).max(64) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesSuggested: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        continuation: z
          .string()
          .meta({
            description:
              'Continuation Id for database pagination. Initially null but later used to paginate.',
            readOnly: false,
          })
          .exactOptional(),
        maxCount: z
          .int32()
          .meta({
            description: 'Maximum number of results you want to be returned in the response.',
            readOnly: false,
          })
          .exactOptional(),
        session: z
          .string()
          .meta({
            description:
              'SessionId for database query. Initially set to null but later used to paginate.',
            readOnly: false,
          })
          .exactOptional(),
        sortBy: z
          .enum(['UncertaintyAscending', 'UncertaintyDescending'])
          .meta({ description: 'OrderBy. Ordering mechanism for your results.', readOnly: false })
          .exactOptional(),
        tagIds: z
          .array(z.uuid())
          .meta({
            description: 'Existing TagIds in project to filter suggested tags on.',
            readOnly: false,
          })
          .exactOptional(),
        threshold: z
          .number()
          .meta({
            description: 'Confidence threshold to filter suggested tags on.',
            readOnly: false,
          })
          .exactOptional(),
      }),
    )
    .output(SuggestedTagAndRegionQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesSuggestedCount: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        tagIds: z
          .array(z.uuid())
          .meta({
            description: 'Existing TagIds in project to get suggested tags count for.',
            readOnly: false,
          })
          .exactOptional(),
        threshold: z
          .number()
          .meta({
            description: 'Confidence threshold to filter suggested tags on.',
            readOnly: false,
          })
          .exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.int32()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesTagged: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid().exactOptional(),
        tagIds: z.array(z.uuid()).min(0).max(20).exactOptional(),
        orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
        take: z.int32().min(0).max(256).default(50).exactOptional(),
        skip: z.int32().default(0).exactOptional(),
      }),
    )
    .output(z.array(ImageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesTaggedCount: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid().exactOptional(),
        tagIds: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesTags: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        tags: z
          .array(ImageTagCreateEntrySchema)
          .meta({ description: 'Image Tag entries to include in this batch.', readOnly: false })
          .exactOptional(),
      }),
    )
    .output(ImageTagCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdImagesTags: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        imageIds: z.array(z.uuid()).min(0).max(64),
        tagIds: z.array(z.uuid()).min(0).max(20),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesUntagged: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid().exactOptional(),
        orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
        take: z.int32().min(0).max(256).default(50).exactOptional(),
        skip: z.int32().default(0).exactOptional(),
      }),
    )
    .output(z.array(ImageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdImagesUntaggedCount: t.procedure
    .input(z.object({ projectId: z.uuid(), iterationId: z.uuid().exactOptional() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesUrls: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        images: z.array(ImageUrlCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
        tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
      }),
    )
    .output(ImageCreateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdImagesImageIdRegionproposals: t.procedure
    .input(z.object({ projectId: z.uuid(), imageId: z.uuid() }))
    .output(ImageRegionProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterations: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .output(z.array(IterationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationId: t.procedure
    .input(z.object({ projectId: z.uuid(), iterationId: z.uuid() }))
    .output(IterationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdIterationsIterationId: t.procedure
    .input(z.object({ projectId: z.uuid(), iterationId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdIterationsIterationId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        classificationType: z
          .enum(['Multiclass', 'Multilabel'])
          .nullable()
          .meta({ description: 'Gets the classification type of the project.', readOnly: true })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Gets the time this iteration was completed.', readOnly: true })
          .exactOptional(),
        domainId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Get or sets a guid of the domain the iteration has been trained on.',
            readOnly: true,
          })
          .exactOptional(),
        exportable: z
          .boolean()
          .meta({
            description: 'Whether the iteration can be exported to another format for download.',
            readOnly: true,
          })
          .exactOptional(),
        exportableTo: z
          .array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']))
          .meta({ description: 'A set of platforms this iteration can export to.', readOnly: true })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'Gets the id of the iteration.', readOnly: true })
          .exactOptional(),
        lastModified: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Gets the time this iteration was last modified.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Gets or sets the name of the iteration.', readOnly: false }),
        originalPublishResourceId: z
          .string()
          .meta({
            description: 'Resource Provider Id this iteration was originally published to.',
            readOnly: true,
          })
          .exactOptional(),
        publishName: z
          .string()
          .meta({ description: 'Name of the published model.', readOnly: true })
          .exactOptional(),
        reservedBudgetInHours: z
          .int32()
          .meta({
            description: 'Gets the reserved advanced training budget for the iteration.',
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'Gets the current iteration status.', readOnly: true })
          .exactOptional(),
        trainedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Gets the time this iteration was last modified.', readOnly: true })
          .exactOptional(),
        trainingTimeInMinutes: z
          .int32()
          .meta({ description: 'Gets the training time for the iteration.', readOnly: true })
          .exactOptional(),
        trainingType: z
          .enum(['Regular', 'Advanced'])
          .meta({ description: 'Gets the training type of the iteration.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(IterationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdExport: t.procedure
    .input(z.object({ projectId: z.uuid(), iterationId: z.uuid() }))
    .output(z.array(ExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdIterationsIterationIdExport: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        platform: z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
        flavor: z
          .enum([
            'Linux',
            'Windows',
            'ONNX10',
            'ONNX12',
            'ARM',
            'TensorFlowNormal',
            'TensorFlowLite',
          ])
          .exactOptional(),
      }),
    )
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformance: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        threshold: z.float32().exactOptional(),
        overlapThreshold: z.float32().exactOptional(),
      }),
    )
    .output(IterationPerformanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformanceImages: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        tagIds: z.array(z.uuid()).min(0).max(20).exactOptional(),
        orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
        take: z.int32().min(0).max(256).default(50).exactOptional(),
        skip: z.int32().default(0).exactOptional(),
      }),
    )
    .output(z.array(ImagePerformanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIterationsIterationIdPerformanceImagesCount: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        tagIds: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdIterationsIterationIdPublish: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        publishName: z.string(),
        predictionId: z.string(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdIterationsIterationIdPublish: t.procedure
    .input(z.object({ projectId: z.uuid(), iterationId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdPredictions: t.procedure
    .input(z.object({ projectId: z.uuid(), ids: z.array(z.uuid()).min(0).max(64) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPredictionsQuery: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        application: z.string().meta({ readOnly: false }).exactOptional(),
        continuation: z.string().meta({ readOnly: false }).exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: false })
          .exactOptional(),
        iterationId: z.uuid().nullable().meta({ readOnly: false }).exactOptional(),
        maxCount: z.int32().meta({ readOnly: false }).exactOptional(),
        orderBy: z
          .enum(['Newest', 'Oldest', 'Suggested'])
          .meta({ readOnly: false })
          .exactOptional(),
        session: z.string().meta({ readOnly: false }).exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: false })
          .exactOptional(),
        tags: z.array(PredictionQueryTagSchema).meta({ readOnly: false }).exactOptional(),
      }),
    )
    .output(PredictionQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdQuicktestImage: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid().exactOptional(),
        store: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdQuicktestUrl: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid().exactOptional(),
        store: z.boolean().default(true).exactOptional(),
        url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTags: t.procedure
    .input(z.object({ projectId: z.uuid(), iterationId: z.uuid().exactOptional() }))
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTags: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        name: z.string(),
        description: z.string().exactOptional(),
        type: z.enum(['Regular', 'Negative']).exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTagsTagId: t.procedure
    .input(
      z.object({ projectId: z.uuid(), tagId: z.uuid(), iterationId: z.uuid().exactOptional() }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTagsTagId: t.procedure
    .input(z.object({ projectId: z.uuid(), tagId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdTagsTagId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        tagId: z.uuid(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the description of the tag.', readOnly: false }),
        id: z.uuid().meta({ description: 'Gets the Tag ID.', readOnly: true }).exactOptional(),
        imageCount: z
          .int32()
          .meta({ description: 'Gets the number of images with this tag.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Gets or sets the name of the tag.', readOnly: false }),
        type: z
          .enum(['Regular', 'Negative'])
          .meta({ description: 'Gets or sets the type of the tag.', readOnly: false }),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTagsandregionsSuggestions: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        iterationId: z.uuid(),
        imageIds: z.array(z.uuid()).min(0).max(64),
      }),
    )
    .output(z.array(SuggestedTagAndRegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTrain: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        trainingType: z.enum(['Regular', 'Advanced']).exactOptional(),
        reservedBudgetInHours: z.int32().default(0).exactOptional(),
        forceTrain: z.boolean().default(false).exactOptional(),
        notificationEmailAddress: z.string().exactOptional(),
        selectedTags: z
          .array(z.uuid())
          .meta({
            description:
              'List of tags selected for this training session, other tags in the project will be ignored.',
            readOnly: false,
          })
          .exactOptional(),
      }),
    )
    .output(IterationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
