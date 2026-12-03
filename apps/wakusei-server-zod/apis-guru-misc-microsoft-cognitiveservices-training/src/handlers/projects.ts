import { os } from '@orpc/server'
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

export const getProjects = os
  .route({ method: 'GET', path: '/projects', tags: ['ProjectApi'], summary: 'Get your projects.' })
  .output(z.array(ProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({ method: 'POST', path: '/projects', tags: ['ProjectApi'], summary: 'Create a project.' })
  .input(
    z.object({
      name: z.string(),
      description: z.string().exactOptional(),
      domainId: z.uuid().exactOptional(),
      classificationType: z.enum(['Multiclass', 'Multilabel']).exactOptional(),
      targetExportPlatforms: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK'])),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsImport = os
  .route({
    method: 'POST',
    path: '/projects/import',
    tags: ['ProjectApi'],
    summary: 'Imports a project.',
  })
  .input(z.object({ token: z.string() }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}',
    tags: ['ProjectApi'],
    summary: 'Get a specific project.',
  })
  .input(z.object({ projectId: z.uuid() }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}',
    tags: ['ProjectApi'],
    summary: 'Delete a specific project.',
    successStatus: 204,
  })
  .input(z.object({ projectId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectId = os
  .route({
    method: 'PATCH',
    path: '/projects/{projectId}',
    tags: ['ProjectApi'],
    summary: 'Update a specific project.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdExport = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/export',
    tags: ['ProjectApi'],
    summary: 'Exports a project.',
  })
  .input(z.object({ projectId: z.uuid() }))
  .output(ProjectExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImages = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images',
    tags: ['ImageApi'],
    summary: 'Add the provided images to the set of training images.',
    description:
      'This API accepts body content as multipart/form-data and application/octet-stream. When using multipart\r\nmultiple image files can be sent at once, with a maximum of 64 files',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      tagIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(20),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(ImageCreateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdImages = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/images',
    tags: ['ImageApi'],
    summary: 'Delete images from the set of training images.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      imageIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(256),
          ),
        )
        .exactOptional(),
      allImages: z.stringbool().exactOptional(),
      allIterations: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesFiles = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/files',
    tags: ['ImageApi'],
    summary: 'Add the provided batch of images to the set of training images.',
    description:
      'This API accepts a batch of files, and optionally tags, to create images. There is a limit of 64 images and 20 tags.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      images: z.array(ImageFileCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
      tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
    }),
  )
  .output(ImageCreateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdImagesId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/images/id',
    tags: ['ImageApi'],
    summary: 'Get images by id for a given project iteration.',
    description:
      'This API will return a set of Images for the specified tags and optionally iteration. If no iteration is specified the\r\ncurrent workspace is used.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      imageIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(256),
          ),
        )
        .exactOptional(),
      iterationId: z.uuid().exactOptional(),
    }),
  )
  .output(z.array(ImageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesPredictions = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/predictions',
    tags: ['ImageApi'],
    summary: 'Add the specified predicted images to the set of training images.',
    description:
      'This API creates a batch of images from predicted images specified. There is a limit of 64 images and 20 tags.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      images: z.array(ImageIdCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
      tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
    }),
  )
  .output(ImageCreateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesRegions = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/regions',
    tags: ['ImageApi'],
    summary: 'Create a set of image regions.',
    description:
      'This API accepts a batch of image regions, and optionally tags, to update existing images with region information.\r\nThere is a limit of 64 entries in the batch.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      regions: z.array(ImageRegionCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
    }),
  )
  .output(ImageRegionCreateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdImagesRegions = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/images/regions',
    tags: ['ImageApi'],
    summary: 'Delete a set of image regions.',
    successStatus: 204,
  })
  .input(
    z.object({
      projectId: z.uuid(),
      regionIds: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(64),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesSuggested = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/suggested',
    tags: ['ImageApi'],
    summary:
      'Get untagged images whose suggested tags match given tags. Returns empty array if no images are found.',
    description:
      'This API will fetch untagged images filtered by suggested tags Ids. It returns an empty array if no images are found.',
  })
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
        .meta({ description: 'Confidence threshold to filter suggested tags on.', readOnly: false })
        .exactOptional(),
    }),
  )
  .output(SuggestedTagAndRegionQuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesSuggestedCount = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/suggested/count',
    tags: ['ImageApi'],
    summary:
      'Get count of images whose suggested tags match given tags and their probabilities are greater than or equal to the given threshold. Returns count as 0 if none found.',
    description:
      'This API takes in tagIds to get count of untagged images per suggested tags for a given threshold.',
  })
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
        .meta({ description: 'Confidence threshold to filter suggested tags on.', readOnly: false })
        .exactOptional(),
    }),
  )
  .output(z.record(z.string(), z.int32()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdImagesTagged = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/images/tagged',
    tags: ['ImageApi'],
    summary: 'Get tagged images for a given project iteration.',
    description:
      'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.\r\nThe filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid().exactOptional(),
      tagIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(20),
          ),
        )
        .exactOptional(),
      orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
      take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(256),
        )
        .default(50)
        .exactOptional(),
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(ImageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdImagesTaggedCount = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/images/tagged/count',
    tags: ['ImageApi'],
    summary: 'Gets the number of images tagged with the provided {tagIds}.',
    description:
      'The filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid().exactOptional(),
      tagIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesTags = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/tags',
    tags: ['ImageApi'],
    summary: 'Associate a set of images with a set of tags.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdImagesTags = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/images/tags',
    tags: ['ImageApi'],
    summary: 'Remove a set of tags from a set of images.',
    successStatus: 204,
  })
  .input(
    z.object({
      projectId: z.uuid(),
      imageIds: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(64),
        ),
      ),
      tagIds: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(20),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdImagesUntagged = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/images/untagged',
    tags: ['ImageApi'],
    summary: 'Get untagged images for a given project iteration.',
    description:
      'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid().exactOptional(),
      orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
      take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(256),
        )
        .default(50)
        .exactOptional(),
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(ImageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdImagesUntaggedCount = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/images/untagged/count',
    tags: ['ImageApi'],
    summary: 'Gets the number of untagged images.',
    description:
      'This API returns the images which have no tags for a given project and optionally an iteration. If no iteration is specified the\r\ncurrent workspace is used.',
  })
  .input(z.object({ projectId: z.uuid(), iterationId: z.uuid().exactOptional() }))
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesUrls = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/urls',
    tags: ['ImageApi'],
    summary: 'Add the provided images urls to the set of training images.',
    description:
      'This API accepts a batch of urls, and optionally tags, to create images. There is a limit of 64 images and 20 tags.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      images: z.array(ImageUrlCreateEntrySchema).meta({ readOnly: false }).exactOptional(),
      tagIds: z.array(z.uuid()).meta({ readOnly: false }).exactOptional(),
    }),
  )
  .output(ImageCreateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesImageIdRegionproposals = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/{imageId}/regionproposals',
    tags: ['ImageRegionProposalApi'],
    summary: 'Get region proposals for an image. Returns empty array if no proposals are found.',
    description:
      'This API will get region proposals for an image along with confidences for the region. It returns an empty array if no proposals are found.',
  })
  .input(z.object({ projectId: z.uuid(), imageId: z.uuid() }))
  .output(ImageRegionProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdIterations = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/iterations',
    tags: ['ProjectApi'],
    summary: 'Get iterations for the project.',
  })
  .input(z.object({ projectId: z.uuid() }))
  .output(z.array(IterationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdIterationsIterationId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/iterations/{iterationId}',
    tags: ['ProjectApi'],
    summary: 'Get a specific iteration.',
  })
  .input(z.object({ projectId: z.uuid(), iterationId: z.uuid() }))
  .output(IterationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdIterationsIterationId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/iterations/{iterationId}',
    tags: ['ProjectApi'],
    summary: 'Delete a specific iteration of a project.',
    successStatus: 204,
  })
  .input(z.object({ projectId: z.uuid(), iterationId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdIterationsIterationId = os
  .route({
    method: 'PATCH',
    path: '/projects/{projectId}/iterations/{iterationId}',
    tags: ['ProjectApi'],
    summary: 'Update a specific iteration.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdIterationsIterationIdExport = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/iterations/{iterationId}/export',
    tags: ['ProjectApi'],
    summary: 'Get the list of exports for a specific iteration.',
  })
  .input(z.object({ projectId: z.uuid(), iterationId: z.uuid() }))
  .output(z.array(ExportSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdIterationsIterationIdExport = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/iterations/{iterationId}/export',
    tags: ['ProjectApi'],
    summary: 'Export a trained iteration.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid(),
      platform: z.enum(['CoreML', 'TensorFlow', 'DockerFile', 'ONNX', 'VAIDK']),
      flavor: z
        .enum(['Linux', 'Windows', 'ONNX10', 'ONNX12', 'ARM', 'TensorFlowNormal', 'TensorFlowLite'])
        .exactOptional(),
    }),
  )
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdIterationsIterationIdPerformance = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/iterations/{iterationId}/performance',
    tags: ['ProjectApi'],
    summary: 'Get detailed performance information about an iteration.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid(),
      threshold: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      overlapThreshold: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
    }),
  )
  .output(IterationPerformanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdIterationsIterationIdPerformanceImages = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/iterations/{iterationId}/performance/images',
    tags: ['ProjectApi'],
    summary: 'Get image with its prediction for a given project iteration.',
    description:
      'This API supports batching and range selection. By default it will only return first 50 images matching images.\r\nUse the {take} and {skip} parameters to control how many images to return in a given batch.\r\nThe filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid(),
      tagIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).min(0).max(20),
          ),
        )
        .exactOptional(),
      orderBy: z.enum(['Newest', 'Oldest']).exactOptional(),
      take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(256),
        )
        .default(50)
        .exactOptional(),
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(ImagePerformanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdIterationsIterationIdPerformanceImagesCount = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/iterations/{iterationId}/performance/images/count',
    tags: ['ProjectApi'],
    summary:
      'Gets the number of images tagged with the provided {tagIds} that have prediction results from\r\ntraining for the provided iteration {iterationId}.',
    description:
      'The filtering is on an and/or relationship. For example, if the provided tag ids are for the "Dog" and\r\n"Cat" tags, then only images tagged with Dog and/or Cat will be returned',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid(),
      tagIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdIterationsIterationIdPublish = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/iterations/{iterationId}/publish',
    tags: ['ProjectApi'],
    summary: 'Publish a specific iteration.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid(),
      publishName: z.string(),
      predictionId: z.string(),
    }),
  )
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdIterationsIterationIdPublish = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/iterations/{iterationId}/publish',
    tags: ['ProjectApi'],
    summary: 'Unpublish a specific iteration.',
    successStatus: 204,
  })
  .input(z.object({ projectId: z.uuid(), iterationId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdPredictions = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/predictions',
    tags: ['PredictionsApi'],
    summary: 'Delete a set of predicted images and their associated prediction results.',
    successStatus: 204,
  })
  .input(
    z.object({
      projectId: z.uuid(),
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(64),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdPredictionsQuery = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/predictions/query',
    tags: ['PredictionsApi'],
    summary: 'Get images that were sent to your prediction endpoint.',
  })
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
      orderBy: z.enum(['Newest', 'Oldest', 'Suggested']).meta({ readOnly: false }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdQuicktestImage = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/quicktest/image',
    tags: ['PredictionsApi'],
    summary: 'Quick test an image.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid().exactOptional(),
      store: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdQuicktestUrl = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/quicktest/url',
    tags: ['PredictionsApi'],
    summary: 'Quick test an image url.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid().exactOptional(),
      store: z.stringbool().default(true).exactOptional(),
      url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdTags = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/tags',
    tags: ['TagsApi'],
    summary: 'Get the tags for a given project and iteration.',
  })
  .input(z.object({ projectId: z.uuid(), iterationId: z.uuid().exactOptional() }))
  .output(z.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdTags = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/tags',
    tags: ['TagsApi'],
    summary: 'Create a tag for the project.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      name: z.string(),
      description: z.string().exactOptional(),
      type: z.enum(['Regular', 'Negative']).exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdTagsTagId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/tags/{tagId}',
    tags: ['TagsApi'],
    summary: 'Get information about a specific tag.',
  })
  .input(z.object({ projectId: z.uuid(), tagId: z.uuid(), iterationId: z.uuid().exactOptional() }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/tags/{tagId}',
    tags: ['TagsApi'],
    summary: 'Delete a tag from the project.',
    successStatus: 204,
  })
  .input(z.object({ projectId: z.uuid(), tagId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdTagsTagId = os
  .route({
    method: 'PATCH',
    path: '/projects/{projectId}/tags/{tagId}',
    tags: ['TagsApi'],
    summary: 'Update a tag.',
  })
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
      name: z.string().meta({ description: 'Gets or sets the name of the tag.', readOnly: false }),
      type: z
        .enum(['Regular', 'Negative'])
        .meta({ description: 'Gets or sets the type of the tag.', readOnly: false }),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdTagsandregionsSuggestions = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/tagsandregions/suggestions',
    tags: ['SuggestTagsAndRegionsApi'],
    summary:
      'Suggest tags and regions for an array/batch of untagged images. Returns empty array if no tags are found.',
    description:
      'This API will get suggested tags and regions for an array/batch of untagged images along with confidences for the tags. It returns an empty array if no tags are found.\r\nThere is a limit of 64 images in the batch.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      iterationId: z.uuid(),
      imageIds: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(0).max(64),
        ),
      ),
    }),
  )
  .output(z.array(SuggestedTagAndRegionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdTrain = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/train',
    tags: ['ProjectApi'],
    summary: 'Queues project for training.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      trainingType: z.enum(['Regular', 'Advanced']).exactOptional(),
      reservedBudgetInHours: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      forceTrain: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
