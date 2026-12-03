import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(ProjectSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({ method: 'POST', path: '/projects', tags: ['ProjectApi'], summary: 'Create a project.' })
  .input(
    type({
      name: type('string'),
      'description?': type('string'),
      'domainId?': type('string.uuid'),
      'classificationType?': type("'Multiclass' | 'Multilabel'"),
      'targetExportPlatforms?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'").array(),
        ),
      ),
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
  .input(type({ token: type('string') }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}',
    tags: ['ProjectApi'],
    summary: 'Get a specific project.',
  })
  .input(type({ projectId: type('string.uuid') }))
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
  .input(type({ projectId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectId = os
  .route({
    method: 'PATCH',
    path: '/projects/{projectId}',
    tags: ['ProjectApi'],
    summary: 'Update a specific project.',
  })
  .input(
    type({
      projectId: type('string.uuid'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Gets the date this project was created.'),
      description: type('string | null').describe('Gets or sets the description of the project.'),
      'drModeEnabled?': type('boolean | null').describe(
        'Gets if the Disaster Recovery (DR) mode is on, indicating the project is temporarily read-only.',
      ),
      'id?': type('string.uuid').describe('Gets the project id.'),
      'lastModified?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Gets the date this project was last modified.'),
      name: type('string').describe('Gets or sets the name of the project.'),
      settings: ProjectSettingsSchema,
      'status?': type("'Succeeded' | 'Importing' | 'Failed'").describe(
        'Gets the status of the project.',
      ),
      'thumbnailUri?': type('string').describe('Gets the thumbnail url representing the image.'),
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
  .input(type({ projectId: type('string.uuid') }))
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
    type({
      projectId: type('string.uuid'),
      'tagIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        ),
      ),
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
    type({
      projectId: type('string.uuid'),
      'imageIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 256')),
        ),
      ),
      'allImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allIterations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      projectId: type('string.uuid'),
      'images?': type(ImageFileCreateEntrySchema).array(),
      'tagIds?': type('string.uuid[]'),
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
    type({
      projectId: type('string.uuid'),
      'imageIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 256')),
        ),
      ),
      'iterationId?': type('string.uuid'),
    }),
  )
  .output(type(ImageSchema).array())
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
    type({
      projectId: type('string.uuid'),
      'images?': type(ImageIdCreateEntrySchema).array(),
      'tagIds?': type('string.uuid[]'),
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
    type({
      projectId: type('string.uuid'),
      'regions?': type(ImageRegionCreateEntrySchema).array(),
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
    type({
      projectId: type('string.uuid'),
      regionIds: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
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
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      'continuation?': type('string').describe(
        'Continuation Id for database pagination. Initially null but later used to paginate.',
      ),
      'maxCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Maximum number of results you want to be returned in the response.',
      ),
      'session?': type('string').describe(
        'SessionId for database query. Initially set to null but later used to paginate.',
      ),
      'sortBy?': type("'UncertaintyAscending' | 'UncertaintyDescending'").describe(
        'OrderBy. Ordering mechanism for your results.',
      ),
      'tagIds?': type('string.uuid[]').describe(
        'Existing TagIds in project to filter suggested tags on.',
      ),
      'threshold?': type('number').describe('Confidence threshold to filter suggested tags on.'),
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
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      'tagIds?': type('string.uuid[]').describe(
        'Existing TagIds in project to get suggested tags count for.',
      ),
      'threshold?': type('number').describe('Confidence threshold to filter suggested tags on.'),
    }),
  )
  .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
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
    type({
      projectId: type('string.uuid'),
      'iterationId?': type('string.uuid'),
      'tagIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        ),
      ),
      'orderBy?': type("'Newest' | 'Oldest'"),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
        ),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ImageSchema).array())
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
    type({
      projectId: type('string.uuid'),
      'iterationId?': type('string.uuid'),
      'tagIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
    }),
  )
  .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdImagesTags = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/images/tags',
    tags: ['ImageApi'],
    summary: 'Associate a set of images with a set of tags.',
  })
  .input(
    type({
      projectId: type('string.uuid'),
      'tags?': type(ImageTagCreateEntrySchema)
        .array()
        .describe('Image Tag entries to include in this batch.'),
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
    type({
      projectId: type('string.uuid'),
      imageIds: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
        ),
      ),
      tagIds: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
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
    type({
      projectId: type('string.uuid'),
      'iterationId?': type('string.uuid'),
      'orderBy?': type("'Newest' | 'Oldest'"),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
        ),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ImageSchema).array())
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
  .input(type({ projectId: type('string.uuid'), 'iterationId?': type('string.uuid') }))
  .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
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
    type({
      projectId: type('string.uuid'),
      'images?': type(ImageUrlCreateEntrySchema).array(),
      'tagIds?': type('string.uuid[]'),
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
  .input(type({ projectId: type('string.uuid'), imageId: type('string.uuid') }))
  .output(ImageRegionProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdIterations = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/iterations',
    tags: ['ProjectApi'],
    summary: 'Get iterations for the project.',
  })
  .input(type({ projectId: type('string.uuid') }))
  .output(type(IterationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdIterationsIterationId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/iterations/{iterationId}',
    tags: ['ProjectApi'],
    summary: 'Get a specific iteration.',
  })
  .input(type({ projectId: type('string.uuid'), iterationId: type('string.uuid') }))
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
  .input(type({ projectId: type('string.uuid'), iterationId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdIterationsIterationId = os
  .route({
    method: 'PATCH',
    path: '/projects/{projectId}/iterations/{iterationId}',
    tags: ['ProjectApi'],
    summary: 'Update a specific iteration.',
  })
  .input(
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      'classificationType?': type("'Multiclass' | 'Multilabel' | null").describe(
        'Gets the classification type of the project.',
      ),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Gets the time this iteration was completed.'),
      'domainId?': type('string.uuid | null').describe(
        'Get or sets a guid of the domain the iteration has been trained on.',
      ),
      'exportable?': type('boolean').describe(
        'Whether the iteration can be exported to another format for download.',
      ),
      'exportableTo?': type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'")
        .array()
        .describe('A set of platforms this iteration can export to.'),
      'id?': type('string.uuid').describe('Gets the id of the iteration.'),
      'lastModified?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Gets the time this iteration was last modified.'),
      name: type('string').describe('Gets or sets the name of the iteration.'),
      'originalPublishResourceId?': type('string').describe(
        'Resource Provider Id this iteration was originally published to.',
      ),
      'publishName?': type('string').describe('Name of the published model.'),
      'reservedBudgetInHours?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets the reserved advanced training budget for the iteration.'),
      'status?': type('string').describe('Gets the current iteration status.'),
      'trainedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets the time this iteration was last modified.'),
      'trainingTimeInMinutes?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets the training time for the iteration.'),
      'trainingType?': type("'Regular' | 'Advanced'").describe(
        'Gets the training type of the iteration.',
      ),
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
  .input(type({ projectId: type('string.uuid'), iterationId: type('string.uuid') }))
  .output(type(ExportSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdIterationsIterationIdExport = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/iterations/{iterationId}/export',
    tags: ['ProjectApi'],
    summary: 'Export a trained iteration.',
  })
  .input(
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      platform: type("'CoreML' | 'TensorFlow' | 'DockerFile' | 'ONNX' | 'VAIDK'"),
      'flavor?': type(
        "'Linux' | 'Windows' | 'ONNX10' | 'ONNX12' | 'ARM' | 'TensorFlowNormal' | 'TensorFlowLite'",
      ),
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
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'overlapThreshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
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
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      'tagIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 20')),
        ),
      ),
      'orderBy?': type("'Newest' | 'Oldest'"),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 256',
        ),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ImagePerformanceSchema).array())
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
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      'tagIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
    }),
  )
  .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdIterationsIterationIdPublish = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/iterations/{iterationId}/publish',
    tags: ['ProjectApi'],
    summary: 'Publish a specific iteration.',
  })
  .input(
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      publishName: type('string'),
      predictionId: type('string'),
    }),
  )
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdIterationsIterationIdPublish = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/iterations/{iterationId}/publish',
    tags: ['ProjectApi'],
    summary: 'Unpublish a specific iteration.',
    successStatus: 204,
  })
  .input(type({ projectId: type('string.uuid'), iterationId: type('string.uuid') }))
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
    type({
      projectId: type('string.uuid'),
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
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
    type({
      projectId: type('string.uuid'),
      'application?': type('string'),
      'continuation?': type('string'),
      'endTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'iterationId?': type('string.uuid | null'),
      'maxCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'orderBy?': type("'Newest' | 'Oldest' | 'Suggested'"),
      'session?': type('string'),
      'startTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'tags?': type(PredictionQueryTagSchema).array(),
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
    type({
      projectId: type('string.uuid'),
      'iterationId?': type('string.uuid'),
      'store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      projectId: type('string.uuid'),
      'iterationId?': type('string.uuid'),
      'store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      url: type('string').describe('Url of the image.'),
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
  .input(type({ projectId: type('string.uuid'), 'iterationId?': type('string.uuid') }))
  .output(type(TagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdTags = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/tags',
    tags: ['TagsApi'],
    summary: 'Create a tag for the project.',
  })
  .input(
    type({
      projectId: type('string.uuid'),
      name: type('string'),
      'description?': type('string'),
      'type?': type("'Regular' | 'Negative'"),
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
  .input(
    type({
      projectId: type('string.uuid'),
      tagId: type('string.uuid'),
      'iterationId?': type('string.uuid'),
    }),
  )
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
  .input(type({ projectId: type('string.uuid'), tagId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdTagsTagId = os
  .route({
    method: 'PATCH',
    path: '/projects/{projectId}/tags/{tagId}',
    tags: ['TagsApi'],
    summary: 'Update a tag.',
  })
  .input(
    type({
      projectId: type('string.uuid'),
      tagId: type('string.uuid'),
      description: type('string | null').describe('Gets or sets the description of the tag.'),
      'id?': type('string.uuid').describe('Gets the Tag ID.'),
      'imageCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets the number of images with this tag.',
      ),
      name: type('string').describe('Gets or sets the name of the tag.'),
      type: type("'Regular' | 'Negative'").describe('Gets or sets the type of the tag.'),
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
    type({
      projectId: type('string.uuid'),
      iterationId: type('string.uuid'),
      imageIds: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('0 <= unknown[] <= 64')),
        ),
      ),
    }),
  )
  .output(type(SuggestedTagAndRegionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdTrain = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/train',
    tags: ['ProjectApi'],
    summary: 'Queues project for training.',
  })
  .input(
    type({
      projectId: type('string.uuid'),
      'trainingType?': type("'Regular' | 'Advanced'"),
      'reservedBudgetInHours?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'forceTrain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'notificationEmailAddress?': type('string'),
      'selectedTags?': type('string.uuid[]').describe(
        'List of tags selected for this training session, other tags in the project will be ignored.',
      ),
    }),
  )
  .output(IterationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
