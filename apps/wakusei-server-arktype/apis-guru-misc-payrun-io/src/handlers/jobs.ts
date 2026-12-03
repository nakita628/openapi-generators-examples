import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchJobInstructionSchema,
  CisJobInstructionBaseSchema,
  DpsJobInstructionSchema,
  JobInfoSchema,
  LinkCollectionSchema,
  LinkSchema,
  PayRunJobInstructionSchema,
  RtiJobInstructionSchema,
  ThirdPartyJobInstructionSchema,
} from '../components'

export const getJobsBatch = os
  .route({
    method: 'GET',
    path: '/Jobs/Batch',
    tags: ['Jobs'],
    summary: 'Get all Batch jobs',
    description: 'Gets all the Batch jobs',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsBatch = os
  .route({
    method: 'POST',
    path: '/Jobs/Batch',
    tags: ['Jobs'],
    summary: 'Create new Batch job',
    description: 'Adds a new Batch job to the queue and returns the job info',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(BatchJobInstructionSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsBatchJobId = os
  .route({
    method: 'DELETE',
    path: '/Jobs/Batch/{JobId}',
    tags: ['Jobs'],
    summary: 'Delete the Batch job',
    description: 'Deletes the the Batch job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsBatchJobIdInfo = os
  .route({
    method: 'GET',
    path: '/Jobs/Batch/{JobId}/Info',
    tags: ['Jobs'],
    summary: 'Get the Batch job information',
    description: 'Return the the Batch job information',
    successDescription: 'The job info object.',
  })
  .input(type({ JobId: type('string') }))
  .output(JobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsBatchJobIdProgress = os
  .route({
    method: 'GET',
    path: '/Jobs/Batch/{JobId}/Progress',
    tags: ['Jobs'],
    summary: 'Get the Batch job progress',
    description: 'Return the the Batch job progress',
    successDescription: 'The current progress of the job expressed as a percentage',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsBatchJobIdStatus = os
  .route({
    method: 'GET',
    path: '/Jobs/Batch/{JobId}/Status',
    tags: ['Jobs'],
    summary: 'Get the Batch job status',
    description: 'Return the the Batch job status',
    successDescription: 'The current status of the job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsCis = os
  .route({
    method: 'GET',
    path: '/Jobs/Cis',
    tags: ['Jobs'],
    summary: 'Get all CIS jobs',
    description: 'Gets all the CIS jobs',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsCis = os
  .route({
    method: 'POST',
    path: '/Jobs/Cis',
    tags: ['Jobs'],
    summary: 'Create new CIS job',
    description: 'Adds a new CIS job to the queue and returns the job info',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(CisJobInstructionBaseSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsCisJobId = os
  .route({
    method: 'DELETE',
    path: '/Jobs/Cis/{JobId}',
    tags: ['Jobs'],
    summary: 'Delete the CIS job',
    description: 'Deletes the the CIS job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsCisJobIdInfo = os
  .route({
    method: 'GET',
    path: '/Jobs/Cis/{JobId}/Info',
    tags: ['Jobs'],
    summary: 'Get the CIS job information',
    description: 'Return the the CIS job information',
    successDescription: 'The job info object.',
  })
  .input(type({ JobId: type('string') }))
  .output(JobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsCisJobIdProgress = os
  .route({
    method: 'GET',
    path: '/Jobs/Cis/{JobId}/Progress',
    tags: ['Jobs'],
    summary: 'Get the CIS job progress',
    description: 'Return the the CIS job progress',
    successDescription: 'The current progress of the job expressed as a percentage',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsCisJobIdStatus = os
  .route({
    method: 'GET',
    path: '/Jobs/Cis/{JobId}/Status',
    tags: ['Jobs'],
    summary: 'Get the CIS job status',
    description: 'Return the the CIS job status',
    successDescription: 'The current status of the job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsDps = os
  .route({
    method: 'GET',
    path: '/Jobs/Dps',
    tags: ['Jobs'],
    summary: 'Get all DPS jobs',
    description: 'Gets all the DPS jobs',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsDps = os
  .route({
    method: 'POST',
    path: '/Jobs/Dps',
    tags: ['Jobs'],
    summary: 'Create new DPS job',
    description: 'Creates the new DPS job to the queue and returns the job info',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(DpsJobInstructionSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsDpsJobId = os
  .route({
    method: 'DELETE',
    path: '/Jobs/Dps/{JobId}',
    tags: ['Jobs'],
    summary: 'Delete the DPS job',
    description: 'Deletes the the DPS job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsDpsJobIdInfo = os
  .route({
    method: 'GET',
    path: '/Jobs/Dps/{JobId}/Info',
    tags: ['Jobs'],
    summary: 'Get the DPS job information',
    description: 'Return the the DPS job information',
    successDescription: 'The job info object.',
  })
  .input(type({ JobId: type('string') }))
  .output(JobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsDpsJobIdProgress = os
  .route({
    method: 'GET',
    path: '/Jobs/Dps/{JobId}/Progress',
    tags: ['Jobs'],
    summary: 'Get the DPS job progress',
    description: 'Return the the DPS job progress',
    successDescription: 'The current progress of the job expressed as a percentage',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsDpsJobIdStatus = os
  .route({
    method: 'GET',
    path: '/Jobs/Dps/{JobId}/Status',
    tags: ['Jobs'],
    summary: 'Get the DPS job status',
    description: 'Return the the DPS job status',
    successDescription: 'The current status of the job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsEmployerEmployerId = os
  .route({
    method: 'GET',
    path: '/Jobs/Employer/{EmployerId}',
    tags: ['Jobs'],
    summary: 'Gets all jobs relating to the employer.',
    description: 'Returns all job information objects for the specified employer.',
    successDescription: 'The serialised array of JobInfo objects',
  })
  .input(type({ EmployerId: type('string') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsPayRuns = os
  .route({
    method: 'GET',
    path: '/Jobs/PayRuns',
    tags: ['Jobs'],
    summary: 'Get all PayRun jobs',
    description: 'Gets all the pay run jobs',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsPayRuns = os
  .route({
    method: 'POST',
    path: '/Jobs/PayRuns',
    tags: ['Jobs'],
    summary: 'Create new PayRun job',
    description: 'Creates the new pay run job to the queue and returns the job info',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(PayRunJobInstructionSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsPayRunsJobId = os
  .route({
    method: 'DELETE',
    path: '/Jobs/PayRuns/{JobId}',
    tags: ['Jobs'],
    summary: 'Delete the pay run job',
    description: 'Deletes the the payrun job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsPayRunsJobIdInfo = os
  .route({
    method: 'GET',
    path: '/Jobs/PayRuns/{JobId}/Info',
    tags: ['Jobs'],
    summary: 'Get the pay run job information',
    description: 'Return the the payrun job information',
    successDescription: 'The job info object.',
  })
  .input(type({ JobId: type('string') }))
  .output(JobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsPayRunsJobIdProgress = os
  .route({
    method: 'GET',
    path: '/Jobs/PayRuns/{JobId}/Progress',
    tags: ['Jobs'],
    summary: 'Get the pay run job progress',
    description: 'Return the the payrun job progress',
    successDescription: 'The current progress of the job expressed as a percentage',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsPayRunsJobIdStatus = os
  .route({
    method: 'GET',
    path: '/Jobs/PayRuns/{JobId}/Status',
    tags: ['Jobs'],
    summary: 'Get the pay run job status',
    description: 'Return the the payrun job status',
    successDescription: 'The current status of the job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsRti = os
  .route({
    method: 'GET',
    path: '/Jobs/Rti',
    tags: ['Jobs'],
    summary: 'Get all RTI jobs',
    description: 'Gets all the RTI jobs',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsRti = os
  .route({
    method: 'POST',
    path: '/Jobs/Rti',
    tags: ['Jobs'],
    summary: 'Create new RTI job',
    description: 'Creates the new RTI job to the queue and returns the job info',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(RtiJobInstructionSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsRtiJobId = os
  .route({
    method: 'DELETE',
    path: '/Jobs/Rti/{JobId}',
    tags: ['Jobs'],
    summary: 'Delete the RTI job',
    description: 'Deletes the the RTI job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsRtiJobIdInfo = os
  .route({
    method: 'GET',
    path: '/Jobs/Rti/{JobId}/Info',
    tags: ['Jobs'],
    summary: 'Get the RTI job information',
    description: 'Return the the RTI job information',
    successDescription: 'The job info object.',
  })
  .input(type({ JobId: type('string') }))
  .output(JobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsRtiJobIdProgress = os
  .route({
    method: 'GET',
    path: '/Jobs/Rti/{JobId}/Progress',
    tags: ['Jobs'],
    summary: 'Get the RTI job progress',
    description: 'Return the the RTI job progress',
    successDescription: 'The current progress of the job expressed as a percentage',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsRtiJobIdStatus = os
  .route({
    method: 'GET',
    path: '/Jobs/Rti/{JobId}/Status',
    tags: ['Jobs'],
    summary: 'Get the RTI job status',
    description: 'Return the the RTI job status',
    successDescription: 'The current status of the job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsThirdParty = os
  .route({
    method: 'GET',
    path: '/Jobs/ThirdParty',
    tags: ['Jobs'],
    summary: 'Get all Third Party jobs',
    description: 'Gets all the Third Party jobs',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsThirdParty = os
  .route({
    method: 'POST',
    path: '/Jobs/ThirdParty',
    tags: ['Jobs'],
    summary: 'Create new Third Party job',
    description: 'Adds a new Third Party job to the queue and returns the job info',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(ThirdPartyJobInstructionSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsThirdPartyJobId = os
  .route({
    method: 'DELETE',
    path: '/Jobs/ThirdParty/{JobId}',
    tags: ['Jobs'],
    summary: 'Delete the Third Party job',
    description: 'Deletes the the Third Party job',
    successStatus: 204,
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsThirdPartyJobIdInfo = os
  .route({
    method: 'GET',
    path: '/Jobs/ThirdParty/{JobId}/Info',
    tags: ['Jobs'],
    summary: 'Get the Third Party job information',
    description: 'Return the the Third Party job information',
    successDescription: 'The job info object.',
  })
  .input(type({ JobId: type('string') }))
  .output(JobInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsThirdPartyJobIdProgress = os
  .route({
    method: 'GET',
    path: '/Jobs/ThirdParty/{JobId}/Progress',
    tags: ['Jobs'],
    summary: 'Get the Third Party job progress',
    description: 'Return the the Third Party job progress',
    successDescription: 'The current progress of the job expressed as a percentage',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsThirdPartyJobIdStatus = os
  .route({
    method: 'GET',
    path: '/Jobs/ThirdParty/{JobId}/Status',
    tags: ['Jobs'],
    summary: 'Get the Third Party job status',
    description: 'Return the the Third Party job status',
    successDescription: 'The current status of the job',
  })
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
