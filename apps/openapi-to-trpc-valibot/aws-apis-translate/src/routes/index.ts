import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSShineFrontendService20170701CreateParallelDataRouter } from './x-amz-target-aws-shine-frontend-service20170701-create-parallel-data'
import { XAmzTargetAWSShineFrontendService20170701DeleteParallelDataRouter } from './x-amz-target-aws-shine-frontend-service20170701-delete-parallel-data'
import { XAmzTargetAWSShineFrontendService20170701DeleteTerminologyRouter } from './x-amz-target-aws-shine-frontend-service20170701-delete-terminology'
import { XAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobRouter } from './x-amz-target-aws-shine-frontend-service20170701-describe-text-translation-job'
import { XAmzTargetAWSShineFrontendService20170701GetParallelDataRouter } from './x-amz-target-aws-shine-frontend-service20170701-get-parallel-data'
import { XAmzTargetAWSShineFrontendService20170701GetTerminologyRouter } from './x-amz-target-aws-shine-frontend-service20170701-get-terminology'
import { XAmzTargetAWSShineFrontendService20170701ImportTerminologyRouter } from './x-amz-target-aws-shine-frontend-service20170701-import-terminology'
import { XAmzTargetAWSShineFrontendService20170701ListLanguagesRouter } from './x-amz-target-aws-shine-frontend-service20170701-list-languages'
import { XAmzTargetAWSShineFrontendService20170701ListParallelDataRouter } from './x-amz-target-aws-shine-frontend-service20170701-list-parallel-data'
import { XAmzTargetAWSShineFrontendService20170701ListTagsForResourceRouter } from './x-amz-target-aws-shine-frontend-service20170701-list-tags-for-resource'
import { XAmzTargetAWSShineFrontendService20170701ListTerminologiesRouter } from './x-amz-target-aws-shine-frontend-service20170701-list-terminologies'
import { XAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsRouter } from './x-amz-target-aws-shine-frontend-service20170701-list-text-translation-jobs'
import { XAmzTargetAWSShineFrontendService20170701StartTextTranslationJobRouter } from './x-amz-target-aws-shine-frontend-service20170701-start-text-translation-job'
import { XAmzTargetAWSShineFrontendService20170701StopTextTranslationJobRouter } from './x-amz-target-aws-shine-frontend-service20170701-stop-text-translation-job'
import { XAmzTargetAWSShineFrontendService20170701TagResourceRouter } from './x-amz-target-aws-shine-frontend-service20170701-tag-resource'
import { XAmzTargetAWSShineFrontendService20170701TranslateDocumentRouter } from './x-amz-target-aws-shine-frontend-service20170701-translate-document'
import { XAmzTargetAWSShineFrontendService20170701TranslateTextRouter } from './x-amz-target-aws-shine-frontend-service20170701-translate-text'
import { XAmzTargetAWSShineFrontendService20170701UntagResourceRouter } from './x-amz-target-aws-shine-frontend-service20170701-untag-resource'
import { XAmzTargetAWSShineFrontendService20170701UpdateParallelDataRouter } from './x-amz-target-aws-shine-frontend-service20170701-update-parallel-data'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSShineFrontendService20170701CreateParallelData:
    XAmzTargetAWSShineFrontendService20170701CreateParallelDataRouter,
  XAmzTargetAWSShineFrontendService20170701DeleteParallelData:
    XAmzTargetAWSShineFrontendService20170701DeleteParallelDataRouter,
  XAmzTargetAWSShineFrontendService20170701DeleteTerminology:
    XAmzTargetAWSShineFrontendService20170701DeleteTerminologyRouter,
  XAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJob:
    XAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobRouter,
  XAmzTargetAWSShineFrontendService20170701GetParallelData:
    XAmzTargetAWSShineFrontendService20170701GetParallelDataRouter,
  XAmzTargetAWSShineFrontendService20170701GetTerminology:
    XAmzTargetAWSShineFrontendService20170701GetTerminologyRouter,
  XAmzTargetAWSShineFrontendService20170701ImportTerminology:
    XAmzTargetAWSShineFrontendService20170701ImportTerminologyRouter,
  XAmzTargetAWSShineFrontendService20170701ListLanguages:
    XAmzTargetAWSShineFrontendService20170701ListLanguagesRouter,
  XAmzTargetAWSShineFrontendService20170701ListParallelData:
    XAmzTargetAWSShineFrontendService20170701ListParallelDataRouter,
  XAmzTargetAWSShineFrontendService20170701ListTagsForResource:
    XAmzTargetAWSShineFrontendService20170701ListTagsForResourceRouter,
  XAmzTargetAWSShineFrontendService20170701ListTerminologies:
    XAmzTargetAWSShineFrontendService20170701ListTerminologiesRouter,
  XAmzTargetAWSShineFrontendService20170701ListTextTranslationJobs:
    XAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsRouter,
  XAmzTargetAWSShineFrontendService20170701StartTextTranslationJob:
    XAmzTargetAWSShineFrontendService20170701StartTextTranslationJobRouter,
  XAmzTargetAWSShineFrontendService20170701StopTextTranslationJob:
    XAmzTargetAWSShineFrontendService20170701StopTextTranslationJobRouter,
  XAmzTargetAWSShineFrontendService20170701TagResource:
    XAmzTargetAWSShineFrontendService20170701TagResourceRouter,
  XAmzTargetAWSShineFrontendService20170701TranslateDocument:
    XAmzTargetAWSShineFrontendService20170701TranslateDocumentRouter,
  XAmzTargetAWSShineFrontendService20170701TranslateText:
    XAmzTargetAWSShineFrontendService20170701TranslateTextRouter,
  XAmzTargetAWSShineFrontendService20170701UntagResource:
    XAmzTargetAWSShineFrontendService20170701UntagResourceRouter,
  XAmzTargetAWSShineFrontendService20170701UpdateParallelData:
    XAmzTargetAWSShineFrontendService20170701UpdateParallelDataRouter,
})
