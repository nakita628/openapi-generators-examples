import { initTRPC } from '@trpc/server'
import { XAmzTargetHealthLakeCreateFHIRDatastoreRouter } from './x-amz-target-health-lake-create-fhir-datastore'
import { XAmzTargetHealthLakeDeleteFHIRDatastoreRouter } from './x-amz-target-health-lake-delete-fhir-datastore'
import { XAmzTargetHealthLakeDescribeFHIRDatastoreRouter } from './x-amz-target-health-lake-describe-fhir-datastore'
import { XAmzTargetHealthLakeDescribeFHIRExportJobRouter } from './x-amz-target-health-lake-describe-fhir-export-job'
import { XAmzTargetHealthLakeDescribeFHIRImportJobRouter } from './x-amz-target-health-lake-describe-fhir-import-job'
import { XAmzTargetHealthLakeListFHIRDatastoresRouter } from './x-amz-target-health-lake-list-fhir-datastores'
import { XAmzTargetHealthLakeListFHIRExportJobsRouter } from './x-amz-target-health-lake-list-fhir-export-jobs'
import { XAmzTargetHealthLakeListFHIRImportJobsRouter } from './x-amz-target-health-lake-list-fhir-import-jobs'
import { XAmzTargetHealthLakeListTagsForResourceRouter } from './x-amz-target-health-lake-list-tags-for-resource'
import { XAmzTargetHealthLakeStartFHIRExportJobRouter } from './x-amz-target-health-lake-start-fhir-export-job'
import { XAmzTargetHealthLakeStartFHIRImportJobRouter } from './x-amz-target-health-lake-start-fhir-import-job'
import { XAmzTargetHealthLakeTagResourceRouter } from './x-amz-target-health-lake-tag-resource'
import { XAmzTargetHealthLakeUntagResourceRouter } from './x-amz-target-health-lake-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetHealthLakeCreateFHIRDatastore: XAmzTargetHealthLakeCreateFHIRDatastoreRouter,
  XAmzTargetHealthLakeDeleteFHIRDatastore: XAmzTargetHealthLakeDeleteFHIRDatastoreRouter,
  XAmzTargetHealthLakeDescribeFHIRDatastore: XAmzTargetHealthLakeDescribeFHIRDatastoreRouter,
  XAmzTargetHealthLakeDescribeFHIRExportJob: XAmzTargetHealthLakeDescribeFHIRExportJobRouter,
  XAmzTargetHealthLakeDescribeFHIRImportJob: XAmzTargetHealthLakeDescribeFHIRImportJobRouter,
  XAmzTargetHealthLakeListFHIRDatastores: XAmzTargetHealthLakeListFHIRDatastoresRouter,
  XAmzTargetHealthLakeListFHIRExportJobs: XAmzTargetHealthLakeListFHIRExportJobsRouter,
  XAmzTargetHealthLakeListFHIRImportJobs: XAmzTargetHealthLakeListFHIRImportJobsRouter,
  XAmzTargetHealthLakeListTagsForResource: XAmzTargetHealthLakeListTagsForResourceRouter,
  XAmzTargetHealthLakeStartFHIRExportJob: XAmzTargetHealthLakeStartFHIRExportJobRouter,
  XAmzTargetHealthLakeStartFHIRImportJob: XAmzTargetHealthLakeStartFHIRImportJobRouter,
  XAmzTargetHealthLakeTagResource: XAmzTargetHealthLakeTagResourceRouter,
  XAmzTargetHealthLakeUntagResource: XAmzTargetHealthLakeUntagResourceRouter,
})
