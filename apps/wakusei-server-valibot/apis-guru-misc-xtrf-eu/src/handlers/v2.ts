import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChargeLanguageCombinationDTOSchema,
  FileCategorizationDtoSchema,
  FileDTOSchema,
  FileLinkCategorizationDtoSchema,
  FilesDtoSchema,
  LanguageCombinationDtoSchema,
  ProjectCreateDTOSchema,
  QuoteCreateDTOSchema,
} from '../components'

export const getV2JobsForExternalId = os
  .route({ method: 'GET', path: '/v2/jobs/for-external-id', tags: ['Jobs (Smart)(v2)'] })
  .input(
    v.object({ externalProjectId: v.optional(v.string()), externalId: v.optional(v.string()) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2JobsJobId = os
  .route({
    method: 'GET',
    path: '/v2/jobs/{jobId}',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Returns details for a job.',
    description: 'Returns details for a job.',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2JobsJobIdDates = os
  .route({
    method: 'PUT',
    path: '/v2/jobs/{jobId}/dates',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Updates dates of a given job.',
    description: 'Updates dates of a given job.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.string(),
      actualEndDate: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      actualStartDate: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      deadline: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      startDate: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2JobsJobIdFilesAddExternalLink = os
  .route({
    method: 'POST',
    path: '/v2/jobs/{jobId}/files/addExternalLink',
    tags: ['Jobs (Smart)(v2)'],
    successStatus: 201,
  })
  .input(
    v.object({
      jobId: v.string(),
      category: v.optional(v.string()),
      externalInfo: v.optional(v.record(v.string(), v.string())),
      filename: v.optional(v.string()),
      languageCombinationIds: v.optional(v.array(LanguageCombinationDtoSchema)),
      languageIds: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2JobsJobIdFilesDelivered = os
  .route({
    method: 'GET',
    path: '/v2/jobs/{jobId}/files/delivered',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Returns list of files delivered in the job.',
    description: 'Returns list of files delivered in the job.',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2JobsJobIdFilesDeliveredAdd = os
  .route({
    method: 'PUT',
    path: '/v2/jobs/{jobId}/files/delivered/add',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Adds files to the project as delivered in the job.',
    description:
      'Adds files to the project as delivered in the job. The files have to be uploaded beforehand (see "POST /jobs/{jobId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ jobId: v.string(), files: v.optional(v.array(FileCategorizationDtoSchema)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2JobsJobIdFilesDeliveredAddLink = os
  .route({
    method: 'POST',
    path: '/v2/jobs/{jobId}/files/delivered/addLink',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Adds file link to the project as a link delivered in the job.',
    description:
      'Adds file link to the project as a link delivered in the job. The following properties can be specified for each file link:<ul><li>url (required, 400 Bad Request is returned otherwise)</li><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
    successStatus: 201,
  })
  .input(
    v.object({
      jobId: v.string(),
      fileLinks: v.optional(v.array(FileLinkCategorizationDtoSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2JobsJobIdFilesDeliveredUpload = os
  .route({
    method: 'POST',
    path: '/v2/jobs/{jobId}/files/delivered/upload',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Uploads file to the project as a file delivered in the job.',
    description:
      'Uploads file to the project as a file delivered in the job. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /jobs/{jobId}/files/add" operation).',
    successStatus: 201,
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2JobsJobIdFilesSharedReferenceFiles = os
  .route({
    method: 'GET',
    path: '/v2/jobs/{jobId}/files/sharedReferenceFiles',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Returns list of files shared with the job as Reference Files.',
    description: 'Returns list of files shared with the job as Reference Files.',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2JobsJobIdFilesSharedReferenceFilesShare = os
  .route({
    method: 'PUT',
    path: '/v2/jobs/{jobId}/files/sharedReferenceFiles/share',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Shares selected files as Reference Files with a job in a project.',
    description:
      'Shares selected files as Reference Files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were already shared with the job. If a file was shared with the job as Work File, it will now be shared as Reference File (and not as Work File).',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2JobsJobIdFilesSharedWorkFiles = os
  .route({
    method: 'GET',
    path: '/v2/jobs/{jobId}/files/sharedWorkFiles',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Returns list of files shared with the job as Work Files.',
    description: 'Returns list of files shared with the job as Work Files.',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2JobsJobIdFilesSharedWorkFilesShare = os
  .route({
    method: 'PUT',
    path: '/v2/jobs/{jobId}/files/sharedWorkFiles/share',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Shares selected files as Work Files with a job in a project.',
    description:
      'Shares selected files as Work Files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were already shared with the job. If a file was shared with the job as Reference File, it will now be shared as Work File (and not as Reference File).',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2JobsJobIdFilesStopSharing = os
  .route({
    method: 'PUT',
    path: '/v2/jobs/{jobId}/files/stopSharing',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Stops sharing selected files with a job in a project.',
    description:
      'Stops sharing selected files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were not shared with the job.',
  })
  .input(v.object({ jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2JobsJobIdInstructions = os
  .route({
    method: 'PUT',
    path: '/v2/jobs/{jobId}/instructions',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Updates instructions for a job.',
    description:
      'Updates instructions for a job. See also "PUT /projects/{projectId}/vendorInstructions" and "PUT /quotes/{quoteId}/vendorInstructions" for updating instructions for all jobs in a project or quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ jobId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2JobsJobIdStatus = os
  .route({
    method: 'PUT',
    path: '/v2/jobs/{jobId}/status',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Changes job status if possible (400 Bad Request is returned otherwise).',
    description:
      'Changes job status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys:<ul><li>OPEN – available when the job has one of the following statuses: ACCEPTED, CANCELED</li><li>ACCEPTED – available when the job has one of the following statuses: OPEN (Vendor and dates have to be set before calling the operation), STARTED</li><li>STARTED – available when the job has one of the following statuses: ACCEPTED, READY</li><li>READY – available when the job has one of the following statuses: STARTED</li><li>CANCELLED – available when the job has one of the following statuses: OPEN, ACCEPTED, STARTED, OFFERS_SENT</li><li>OFFERS_SENT – not available as a target status for this operation</li></ul>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.string(),
      externalId: v.optional(v.string()),
      status: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2JobsJobIdVendor = os
  .route({
    method: 'PUT',
    path: '/v2/jobs/{jobId}/vendor',
    tags: ['Jobs (Smart)(v2)'],
    summary: 'Assigns vendor to a job in a project.',
    description: 'Assigns vendor to a job in a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.string(),
      vendorPriceProfileId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Projects = os
  .route({
    method: 'POST',
    path: '/v2/projects',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Creates a new Smart Project.',
    description:
      'Creates a new Smart Project. If the specified service ID refers to Classic Project, 400 Bad Request is returned instead.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(ProjectCreateDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProjectsFilesArchive = os
  .route({
    method: 'POST',
    path: '/v2/projects/files/archive',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Prepares a ZIP archive that contains the specified files.',
    description: 'Prepares a ZIP archive that contains the specified files.',
    successStatus: 201,
  })
  .input(FilesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsFilesFileId = os
  .route({
    method: 'GET',
    path: '/v2/projects/files/{fileId}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns details of a file.',
    description: 'Returns details of a file.',
  })
  .input(v.object({ fileId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsFilesFileIdDownloadFileName = os
  .route({
    method: 'GET',
    path: '/v2/projects/files/{fileId}/download/{fileName}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Downloads a file content.',
    description: 'Downloads a file content.',
  })
  .input(v.object({ fileId: v.string(), fileName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsForExternalIdExternalProjectId = os
  .route({
    method: 'GET',
    path: '/v2/projects/for-external-id/{externalProjectId}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns project details.',
    description: 'Returns project details.',
  })
  .input(v.object({ externalProjectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns project details.',
    description:
      'Returns project details. If the specified project ID refers to Classic Project, 400 Bad Request is returned instead.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProjectsProjectIdAddJob = os
  .route({
    method: 'POST',
    path: '/v2/projects/{projectId}/addJob',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns process id.',
    successStatus: 201,
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectIdCatToolProject = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}/catToolProject',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns if cat tool project is created or queued.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectIdClientContacts = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}/clientContacts',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns Client Contacts information for a project.',
    description: 'Returns Client Contacts information for a project',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdClientContacts = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/clientContacts',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates Client Contacts for a project.',
    description: 'Updates Client Contacts for a project.',
  })
  .input(
    v.object({
      projectId: v.string(),
      additionalIds: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      primaryId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdClientDeadline = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/clientDeadline',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates Client Deadline for a project.',
    description: 'Updates Client Deadline for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
      value: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdClientNotes = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/clientNotes',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates Client Notes for a project.',
    description: 'Updates Client Notes for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdClientReferenceNumber = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/clientReferenceNumber',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates Client Reference Number for a project.',
    description: 'Updates Client Reference Number for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectIdCustomFields = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}/customFields',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns a list of custom field keys and values for a project.',
    description: 'Returns a list of custom field keys and values for a project.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdCustomFieldsKey = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/customFields/{key}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates a custom field with a specified key in a project',
    description: 'Updates a custom field with a specified key in a project',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.string(), key: v.string(), value: v.optional(v.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectIdFiles = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}/files',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns list of files in a project.',
    description:
      'Returns list of files in a project. Only files added to the project (i.e. files that have assigned category and languages) are listed.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdFilesAdd = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/files/add',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Adds files to the project as added by PM.',
    description:
      'Adds files to the project as added by PM. The files have to be uploaded beforehand (see "POST /v2/projects/{projectId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({ projectId: v.string(), files: v.optional(v.array(FileCategorizationDtoSchema)) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProjectsProjectIdFilesAddExternalLink = os
  .route({
    method: 'POST',
    path: '/v2/projects/{projectId}/files/addExternalLink',
    tags: ['Projects (Smart)(v2)'],
    successStatus: 201,
  })
  .input(
    v.object({
      projectId: v.string(),
      category: v.optional(v.string()),
      externalInfo: v.optional(v.record(v.string(), v.string())),
      filename: v.optional(v.string()),
      languageCombinationIds: v.optional(v.array(LanguageCombinationDtoSchema)),
      languageIds: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProjectsProjectIdFilesAddLink = os
  .route({
    method: 'POST',
    path: '/v2/projects/{projectId}/files/addLink',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Adds file links to the project as added by PM.',
    description:
      'Adds file links to the project as added by PM. The following properties can be specified for each file link:<ul><li>url (required, 400 Bad Request is returned otherwise)</li><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
    successStatus: 201,
  })
  .input(
    v.object({
      projectId: v.string(),
      fileLinks: v.optional(v.array(FileLinkCategorizationDtoSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectIdFilesDeliverable = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}/files/deliverable',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns list of files in a project, that are ready to be delivered to client.',
    description:
      'Returns list of files in a project, that are ready to be delivered to client. A file is considered deliverable to client when all of the following criteria are met:<ul><li>the file was added to a job in the last step in the process</li><li>the file is marked as verified (if it was added in a verification step and the file is verifiable, according to its category)</li><li>the job is finished (has Ready status)</li></ul>',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProjectsProjectIdFilesUpload = os
  .route({
    method: 'POST',
    path: '/v2/projects/{projectId}/files/upload',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Uploads file to the project as a file uploaded by PM.',
    description:
      'Uploads file to the project as a file uploaded by PM. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /v2/projects/{projectId}/files/add" operation',
    successStatus: 201,
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectIdFinance = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}/finance',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns finance information for a project.',
    description: 'Returns finance information for a project.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProjectsProjectIdFinancePayables = os
  .route({
    method: 'POST',
    path: '/v2/projects/{projectId}/finance/payables',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Adds a payable to a project.',
    description: 'Adds a payable to a project.',
    successStatus: 201,
  })
  .input(
    v.object({
      projectId: v.string(),
      calculationUnitId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      catLogFile: v.optional(FileDTOSchema),
      currencyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ignoreMinimumCharge: v.optional(v.boolean()),
      invoiceId: v.optional(v.string()),
      jobId: v.optional(v.object({})),
      jobTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
      languageCombinationIdNumber: v.optional(v.string()),
      minimumCharge: v.optional(v.number()),
      quantity: v.optional(v.number()),
      rate: v.optional(v.number()),
      rateOrigin: v.optional(
        v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      ),
      total: v.optional(v.number()),
      type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdFinancePayablesPayableId = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/finance/payables/{payableId}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates a payable.',
    description: 'Updates a payable.',
  })
  .input(
    v.object({
      projectId: v.string(),
      payableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      calculationUnitId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      currencyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ignoreMinimumCharge: v.optional(v.boolean()),
      invoiceId: v.optional(v.string()),
      jobId: v.optional(v.object({})),
      jobTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
      languageCombinationIdNumber: v.optional(v.string()),
      minimumCharge: v.optional(v.number()),
      quantity: v.optional(v.number()),
      rate: v.optional(v.number()),
      rateOrigin: v.optional(
        v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      ),
      total: v.optional(v.number()),
      type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ProjectsProjectIdFinancePayablesPayableId = os
  .route({
    method: 'DELETE',
    path: '/v2/projects/{projectId}/finance/payables/{payableId}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Deletes a payable.',
    description: 'Deletes a payable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
      payableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProjectsProjectIdFinanceReceivables = os
  .route({
    method: 'POST',
    path: '/v2/projects/{projectId}/finance/receivables',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Adds a receivable to a project.',
    description: 'Adds a receivable to a project.',
    successStatus: 201,
  })
  .input(
    v.object({
      projectId: v.string(),
      calculationUnitId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      catLogFile: v.optional(FileDTOSchema),
      currencyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ignoreMinimumCharge: v.optional(v.boolean()),
      invoiceId: v.optional(v.string()),
      jobTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
      languageCombinationIdNumber: v.optional(v.string()),
      minimumCharge: v.optional(v.number()),
      quantity: v.optional(v.number()),
      rate: v.optional(v.number()),
      rateOrigin: v.optional(
        v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      ),
      taskId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      total: v.optional(v.number()),
      type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdFinanceReceivablesReceivableId = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/finance/receivables/{receivableId}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates a receivable.',
    description: 'Updates a receivable.',
  })
  .input(
    v.object({
      projectId: v.string(),
      receivableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      calculationUnitId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      currencyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ignoreMinimumCharge: v.optional(v.boolean()),
      invoiceId: v.optional(v.string()),
      jobTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
      languageCombinationIdNumber: v.optional(v.string()),
      minimumCharge: v.optional(v.number()),
      quantity: v.optional(v.number()),
      rate: v.optional(v.number()),
      rateOrigin: v.optional(
        v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      ),
      taskId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      total: v.optional(v.number()),
      type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ProjectsProjectIdFinanceReceivablesReceivableId = os
  .route({
    method: 'DELETE',
    path: '/v2/projects/{projectId}/finance/receivables/{receivableId}',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Deletes a receivable.',
    description: 'Deletes a receivable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
      receivableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdInternalNotes = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/internalNotes',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates Internal Notes for a project.',
    description: 'Updates Internal Notes for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectIdJobs = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}/jobs',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns list of jobs in a project.',
    description: 'Returns list of jobs in a project.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdOrderDate = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/orderDate',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates Order Date for a project.',
    description: 'Updates Order Date for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
      value: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectIdProcess = os
  .route({
    method: 'GET',
    path: '/v2/projects/{projectId}/process',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Returns process id.',
  })
  .input(v.object({ projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdSourceLanguage = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/sourceLanguage',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates source language for a project.',
    description: 'Updates source language for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
      sourceLanguageId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdSpecialization = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/specialization',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates specialization for a project.',
    description: 'Updates specialization for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
      specializationId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdStatus = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/status',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Changes project status if possible (400 Bad Request is returned otherwise).',
    description:
      'Changes project status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys: <ul><li>CANCELLED – available when the job has one of the following statuses: OPEN, STARTED</li></ul>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.string(), status: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdTargetLanguages = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/targetLanguages',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates target languages for a project.',
    description: 'Updates target languages for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.string(),
      targetLanguageIds: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdVendorInstructions = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/vendorInstructions',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates instructions for all vendors performing the jobs in a project.',
    description:
      'Updates instructions for all vendors performing the jobs in a project. See also "PUT /jobs/{jobId}/instructions" for updating instructions for a specific job in a project or quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ProjectsProjectIdVolume = os
  .route({
    method: 'PUT',
    path: '/v2/projects/{projectId}/volume',
    tags: ['Projects (Smart)(v2)'],
    summary: 'Updates volume for a project.',
    description: 'Updates volume for a project.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ projectId: v.string(), value: v.optional(v.number()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Quotes = os
  .route({
    method: 'POST',
    path: '/v2/quotes',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Creates a new Smart Quote.',
    description:
      'Creates a new Smart Quote. If the specified service ID refers to Classic Quote, 400 Bad Request is returned instead.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(QuoteCreateDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2QuotesFilesArchive = os
  .route({
    method: 'POST',
    path: '/v2/quotes/files/archive',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Prepares a ZIP archive that contains the specified files.',
    description: 'Prepares a ZIP archive that contains the specified files.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QuotesFilesFileId = os
  .route({
    method: 'GET',
    path: '/v2/quotes/files/{fileId}',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Returns details of a file.',
    description: 'Returns details of a file.',
  })
  .input(v.object({ fileId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QuotesFilesFileIdDownloadFileName = os
  .route({
    method: 'GET',
    path: '/v2/quotes/files/{fileId}/download/{fileName}',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Downloads a file content.',
    description: 'Downloads a file content.',
  })
  .input(v.object({ fileId: v.string(), fileName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QuotesQuoteId = os
  .route({
    method: 'GET',
    path: '/v2/quotes/{quoteId}',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Returns quote details.',
    description:
      'Returns quote details. If the specified quote ID refers to Classic Quote, 400 Bad Request is returned instead.',
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdBusinessDays = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/businessDays',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates Business Days for a quote.',
    description: 'Updates Business Days for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QuotesQuoteIdClientContacts = os
  .route({
    method: 'GET',
    path: '/v2/quotes/{quoteId}/clientContacts',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Returns Client Contacts information for a quote.',
    description: 'Returns Client Contacts information for a quote.',
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdClientContacts = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/clientContacts',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates Client Contacts for a quote.',
    description: 'Updates Client Contacts for a quote.',
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdClientNotes = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/clientNotes',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates Client Notes for a quote.',
    description: 'Updates Client Notes for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ quoteId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdClientReferenceNumber = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/clientReferenceNumber',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates Client Reference Number for a quote.',
    description: 'Updates Client Reference Number for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ quoteId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QuotesQuoteIdCustomFields = os
  .route({
    method: 'GET',
    path: '/v2/quotes/{quoteId}/customFields',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Returns a list of custom field keys and values for a project.',
    description: 'Returns a list of custom field keys and values for a project.',
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdCustomFieldsKey = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/customFields/{key}',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates a custom field with a specified key in a quote.',
    description: 'Updates a custom field with a specified key in a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ quoteId: v.string(), key: v.string(), value: v.optional(v.object({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdExpectedDeliveryDate = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/expectedDeliveryDate',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates Expected Delivery Date for a quote.',
    description: 'Updates Expected Delivery Date for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      quoteId: v.string(),
      value: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QuotesQuoteIdFiles = os
  .route({
    method: 'GET',
    path: '/v2/quotes/{quoteId}/files',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Returns list of files in a quote.',
    description:
      'Returns list of files in a quote. Only files added to the quote (i.e. files that have assigned category and languages) are listed.',
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdFilesAdd = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/files/add',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Adds files to the quote as added by PM.',
    description:
      'Adds files to the quote as added by PM. The files have to be uploaded beforehand (see "POST v2/quotes/{quoteId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      quoteId: v.string(),
      value: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2QuotesQuoteIdFilesUpload = os
  .route({
    method: 'POST',
    path: '/v2/quotes/{quoteId}/files/upload',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Uploads file to the quote as a file uploaded by PM.',
    description:
      'Uploads file to the quote as a file uploaded by PM. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /v2/quotes/{quoteId}/files/add" operation).',
    successStatus: 201,
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QuotesQuoteIdFinance = os
  .route({
    method: 'GET',
    path: '/v2/quotes/{quoteId}/finance',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Returns finance information for a quote.',
    description: 'Returns finance information for a quote.',
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2QuotesQuoteIdFinancePayables = os
  .route({
    method: 'POST',
    path: '/v2/quotes/{quoteId}/finance/payables',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Adds a payable to a quote.',
    description: 'Adds a payable to a quote.',
    successStatus: 201,
  })
  .input(
    v.object({
      quoteId: v.string(),
      calculationUnitId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      catLogFile: v.optional(FileDTOSchema),
      currencyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ignoreMinimumCharge: v.optional(v.boolean()),
      invoiceId: v.optional(v.string()),
      jobId: v.optional(v.object({})),
      jobTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
      languageCombinationIdNumber: v.optional(v.string()),
      minimumCharge: v.optional(v.number()),
      quantity: v.optional(v.number()),
      rate: v.optional(v.number()),
      rateOrigin: v.optional(
        v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      ),
      total: v.optional(v.number()),
      type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdFinancePayablesPayableId = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/finance/payables/{payableId}',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates a payable.',
    description: 'Updates a payable.',
  })
  .input(
    v.object({
      quoteId: v.string(),
      payableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      calculationUnitId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      currencyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ignoreMinimumCharge: v.optional(v.boolean()),
      invoiceId: v.optional(v.string()),
      jobId: v.optional(v.object({})),
      jobTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
      languageCombinationIdNumber: v.optional(v.string()),
      minimumCharge: v.optional(v.number()),
      quantity: v.optional(v.number()),
      rate: v.optional(v.number()),
      rateOrigin: v.optional(
        v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      ),
      total: v.optional(v.number()),
      type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2QuotesQuoteIdFinancePayablesPayableId = os
  .route({
    method: 'DELETE',
    path: '/v2/quotes/{quoteId}/finance/payables/{payableId}',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Deletes a payable.',
    description: 'Deletes a payable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      quoteId: v.string(),
      payableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2QuotesQuoteIdFinanceReceivables = os
  .route({
    method: 'POST',
    path: '/v2/quotes/{quoteId}/finance/receivables',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Adds a receivable to a quote.',
    description: 'Adds a receivable to a quote.',
    successStatus: 201,
  })
  .input(
    v.object({
      quoteId: v.string(),
      calculationUnitId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      catLogFile: v.optional(FileDTOSchema),
      currencyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ignoreMinimumCharge: v.optional(v.boolean()),
      invoiceId: v.optional(v.string()),
      jobTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
      languageCombinationIdNumber: v.optional(v.string()),
      minimumCharge: v.optional(v.number()),
      quantity: v.optional(v.number()),
      rate: v.optional(v.number()),
      rateOrigin: v.optional(
        v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      ),
      taskId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      total: v.optional(v.number()),
      type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdFinanceReceivablesReceivableId = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/finance/receivables/{receivableId}',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates a receivable.',
    description: 'Updates a receivable.',
  })
  .input(
    v.object({
      quoteId: v.string(),
      receivableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      calculationUnitId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      currencyId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ignoreMinimumCharge: v.optional(v.boolean()),
      invoiceId: v.optional(v.string()),
      jobTypeId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageCombination: v.optional(ChargeLanguageCombinationDTOSchema),
      languageCombinationIdNumber: v.optional(v.string()),
      minimumCharge: v.optional(v.number()),
      quantity: v.optional(v.number()),
      rate: v.optional(v.number()),
      rateOrigin: v.optional(
        v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
      ),
      taskId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      total: v.optional(v.number()),
      type: v.optional(v.picklist(['SIMPLE', 'CAT'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2QuotesQuoteIdFinanceReceivablesReceivableId = os
  .route({
    method: 'DELETE',
    path: '/v2/quotes/{quoteId}/finance/receivables/{receivableId}',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Deletes a receivable.',
    description: 'Deletes a receivable.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      quoteId: v.string(),
      receivableId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdInternalNotes = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/internalNotes',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates Internal Notes for a quote.',
    description: 'Updates Internal Notes for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ quoteId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2QuotesQuoteIdJobs = os
  .route({
    method: 'GET',
    path: '/v2/quotes/{quoteId}/jobs',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Returns list of jobs in a quote.',
    description: 'Returns list of jobs in a quote.',
  })
  .input(v.object({ quoteId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdQuoteExpiry = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/quoteExpiry',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates Quote Expiry Date for a quote.',
    description: 'Updates Quote Expiry Date for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      quoteId: v.string(),
      value: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdSourceLanguage = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/sourceLanguage',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates source language for a quote.',
    description: 'Updates source language for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      quoteId: v.string(),
      sourceLanguageId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdSpecialization = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/specialization',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates specialization for a quote.',
    description: 'Updates specialization for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      quoteId: v.string(),
      specializationId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdStatus = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/status',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Changes quote status if possible (400 Bad Request is returned otherwise).',
    description:
      'Changes quote status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys: <ul><li>PENDING – available when the job has one of the following statuses: REQUESTED, REJECTED</li><li>SENT – available when the job has one of the following statuses: PENDING</li><li>APPROVED – available when the job has one of the following statuses: REQUESTED, PENDING, SENT, APPROVED_BY_CLIENT</li><li>REJECTED – available when the job has one of the following statuses: REQUESTED, PENDING, SENT</li></ul>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ quoteId: v.string(), status: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdTargetLanguages = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/targetLanguages',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates target languages for a quote.',
    description: 'Updates target languages for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      quoteId: v.string(),
      targetLanguageIds: v.optional(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdVendorInstructions = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/vendorInstructions',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates instructions for all vendors performing the jobs in a quote.',
    description:
      'Updates instructions for all vendors performing the jobs in a quote. See also "PUT /jobs/{jobId}/instructions" for updating instructions for a specific job in a project or quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ quoteId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2QuotesQuoteIdVolume = os
  .route({
    method: 'PUT',
    path: '/v2/quotes/{quoteId}/volume',
    tags: ['Quotes (Smart)(v2)'],
    summary: 'Updates volume for a quote.',
    description: 'Updates volume for a quote.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ quoteId: v.string(), value: v.optional(v.number()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
