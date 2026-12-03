import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  FileResponseSchema,
  PreviewResponseSchema,
  ProcessSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSchema,
  ReportRequestSchema,
  ReportResponseSchema,
  ReportSchema,
  ResultResponseSchema,
} from './components'

export const contract = {
  getPreviewsFileId: oc
    .route({
      method: 'GET',
      path: '/previews/{file_id}/',
      tags: ['previews'],
      summary: 'Get preview image of uploaded file',
      description:
        'This GET-Method returns the URL where the preview image of uploaded file can downloaded from.',
    })
    .input(type({ file_id: type('string') }))
    .output(PreviewResponseSchema),
  getProcesses: oc
    .route({
      method: 'GET',
      path: '/processes/',
      tags: ['processes'],
      summary: 'Get process list.',
      description: 'This GET-Method lists all on logoraisr available processes.',
    })
    .output(ProcessSchema),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects/',
      tags: ['projects'],
      summary: 'Get user project list.',
      description: "This GET-Method lists the user's projects.",
    })
    .output(ProjectSchema),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects/',
      tags: ['projects'],
      summary: 'Create a new project.',
      description: 'This POST-Method creates a new project.',
      successStatus: 201,
    })
    .input(ProjectRequestSchema)
    .output(ProjectResponseSchema),
  getProjectsProjectNumber: oc
    .route({
      method: 'GET',
      path: '/projects/{project_number}/',
      tags: ['projects'],
      summary: 'Get project details.',
      description: 'This GET-Method returns a specific project.',
    })
    .input(type({ project_number: type('string') }))
    .output(ProjectSchema),
  getReports: oc
    .route({
      method: 'GET',
      path: '/reports/',
      tags: ['reports'],
      summary: 'Get user report list.',
      description: "This GET method lists the user's reports.",
    })
    .output(ReportSchema),
  postReports: oc
    .route({
      method: 'POST',
      path: '/reports/',
      tags: ['reports'],
      summary: 'Create a new report.',
      description: 'This POST-Method creates a new report.',
      successStatus: 201,
    })
    .input(ReportRequestSchema)
    .output(ReportResponseSchema),
  getReportsReportNumber: oc
    .route({
      method: 'GET',
      path: '/reports/{report_number}/',
      tags: ['reports'],
      summary: 'Get report details.',
      description: 'This GET-Method returns the details of a specific report.',
    })
    .input(type({ report_number: type('string') }))
    .output(ReportSchema),
  getResultsResultFileId: oc
    .route({
      method: 'GET',
      path: '/results/{result_file_id}/',
      tags: ['results'],
      summary: 'Get the result from image processing',
      description: 'This GET-Method returns the URL where the result can downloaded from.',
    })
    .input(type({ result_file_id: type('string') }))
    .output(ResultResponseSchema),
  postUploads: oc
    .route({
      method: 'POST',
      path: '/uploads/',
      tags: ['uploads'],
      summary: 'Upload a new image',
      description: 'This POST-Method uploads a new file on the server.',
      successStatus: 201,
    })
    .output(FileResponseSchema),
}
