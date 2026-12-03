import { initTRPC } from '@trpc/server'
import { XAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryRouter } from './x-amz-target-code-commit20150413-associate-approval-rule-template-with-repository'
import { XAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesRouter } from './x-amz-target-code-commit20150413-batch-associate-approval-rule-template-with-repositories'
import { XAmzTargetCodeCommit20150413BatchDescribeMergeConflictsRouter } from './x-amz-target-code-commit20150413-batch-describe-merge-conflicts'
import { XAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesRouter } from './x-amz-target-code-commit20150413-batch-disassociate-approval-rule-template-from-repositories'
import { XAmzTargetCodeCommit20150413BatchGetCommitsRouter } from './x-amz-target-code-commit20150413-batch-get-commits'
import { XAmzTargetCodeCommit20150413BatchGetRepositoriesRouter } from './x-amz-target-code-commit20150413-batch-get-repositories'
import { XAmzTargetCodeCommit20150413CreateApprovalRuleTemplateRouter } from './x-amz-target-code-commit20150413-create-approval-rule-template'
import { XAmzTargetCodeCommit20150413CreateBranchRouter } from './x-amz-target-code-commit20150413-create-branch'
import { XAmzTargetCodeCommit20150413CreateCommitRouter } from './x-amz-target-code-commit20150413-create-commit'
import { XAmzTargetCodeCommit20150413CreatePullRequestRouter } from './x-amz-target-code-commit20150413-create-pull-request'
import { XAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleRouter } from './x-amz-target-code-commit20150413-create-pull-request-approval-rule'
import { XAmzTargetCodeCommit20150413CreateRepositoryRouter } from './x-amz-target-code-commit20150413-create-repository'
import { XAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitRouter } from './x-amz-target-code-commit20150413-create-unreferenced-merge-commit'
import { XAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateRouter } from './x-amz-target-code-commit20150413-delete-approval-rule-template'
import { XAmzTargetCodeCommit20150413DeleteBranchRouter } from './x-amz-target-code-commit20150413-delete-branch'
import { XAmzTargetCodeCommit20150413DeleteCommentContentRouter } from './x-amz-target-code-commit20150413-delete-comment-content'
import { XAmzTargetCodeCommit20150413DeleteFileRouter } from './x-amz-target-code-commit20150413-delete-file'
import { XAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleRouter } from './x-amz-target-code-commit20150413-delete-pull-request-approval-rule'
import { XAmzTargetCodeCommit20150413DeleteRepositoryRouter } from './x-amz-target-code-commit20150413-delete-repository'
import { XAmzTargetCodeCommit20150413DescribeMergeConflictsRouter } from './x-amz-target-code-commit20150413-describe-merge-conflicts'
import { XAmzTargetCodeCommit20150413DescribePullRequestEventsRouter } from './x-amz-target-code-commit20150413-describe-pull-request-events'
import { XAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryRouter } from './x-amz-target-code-commit20150413-disassociate-approval-rule-template-from-repository'
import { XAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesRouter } from './x-amz-target-code-commit20150413-evaluate-pull-request-approval-rules'
import { XAmzTargetCodeCommit20150413GetApprovalRuleTemplateRouter } from './x-amz-target-code-commit20150413-get-approval-rule-template'
import { XAmzTargetCodeCommit20150413GetBlobRouter } from './x-amz-target-code-commit20150413-get-blob'
import { XAmzTargetCodeCommit20150413GetBranchRouter } from './x-amz-target-code-commit20150413-get-branch'
import { XAmzTargetCodeCommit20150413GetCommentRouter } from './x-amz-target-code-commit20150413-get-comment'
import { XAmzTargetCodeCommit20150413GetCommentReactionsRouter } from './x-amz-target-code-commit20150413-get-comment-reactions'
import { XAmzTargetCodeCommit20150413GetCommentsForComparedCommitRouter } from './x-amz-target-code-commit20150413-get-comments-for-compared-commit'
import { XAmzTargetCodeCommit20150413GetCommentsForPullRequestRouter } from './x-amz-target-code-commit20150413-get-comments-for-pull-request'
import { XAmzTargetCodeCommit20150413GetCommitRouter } from './x-amz-target-code-commit20150413-get-commit'
import { XAmzTargetCodeCommit20150413GetDifferencesRouter } from './x-amz-target-code-commit20150413-get-differences'
import { XAmzTargetCodeCommit20150413GetFileRouter } from './x-amz-target-code-commit20150413-get-file'
import { XAmzTargetCodeCommit20150413GetFolderRouter } from './x-amz-target-code-commit20150413-get-folder'
import { XAmzTargetCodeCommit20150413GetMergeCommitRouter } from './x-amz-target-code-commit20150413-get-merge-commit'
import { XAmzTargetCodeCommit20150413GetMergeConflictsRouter } from './x-amz-target-code-commit20150413-get-merge-conflicts'
import { XAmzTargetCodeCommit20150413GetMergeOptionsRouter } from './x-amz-target-code-commit20150413-get-merge-options'
import { XAmzTargetCodeCommit20150413GetPullRequestRouter } from './x-amz-target-code-commit20150413-get-pull-request'
import { XAmzTargetCodeCommit20150413GetPullRequestApprovalStatesRouter } from './x-amz-target-code-commit20150413-get-pull-request-approval-states'
import { XAmzTargetCodeCommit20150413GetPullRequestOverrideStateRouter } from './x-amz-target-code-commit20150413-get-pull-request-override-state'
import { XAmzTargetCodeCommit20150413GetRepositoryRouter } from './x-amz-target-code-commit20150413-get-repository'
import { XAmzTargetCodeCommit20150413GetRepositoryTriggersRouter } from './x-amz-target-code-commit20150413-get-repository-triggers'
import { XAmzTargetCodeCommit20150413ListApprovalRuleTemplatesRouter } from './x-amz-target-code-commit20150413-list-approval-rule-templates'
import { XAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryRouter } from './x-amz-target-code-commit20150413-list-associated-approval-rule-templates-for-repository'
import { XAmzTargetCodeCommit20150413ListBranchesRouter } from './x-amz-target-code-commit20150413-list-branches'
import { XAmzTargetCodeCommit20150413ListPullRequestsRouter } from './x-amz-target-code-commit20150413-list-pull-requests'
import { XAmzTargetCodeCommit20150413ListRepositoriesRouter } from './x-amz-target-code-commit20150413-list-repositories'
import { XAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateRouter } from './x-amz-target-code-commit20150413-list-repositories-for-approval-rule-template'
import { XAmzTargetCodeCommit20150413ListTagsForResourceRouter } from './x-amz-target-code-commit20150413-list-tags-for-resource'
import { XAmzTargetCodeCommit20150413MergeBranchesByFastForwardRouter } from './x-amz-target-code-commit20150413-merge-branches-by-fast-forward'
import { XAmzTargetCodeCommit20150413MergeBranchesBySquashRouter } from './x-amz-target-code-commit20150413-merge-branches-by-squash'
import { XAmzTargetCodeCommit20150413MergeBranchesByThreeWayRouter } from './x-amz-target-code-commit20150413-merge-branches-by-three-way'
import { XAmzTargetCodeCommit20150413MergePullRequestByFastForwardRouter } from './x-amz-target-code-commit20150413-merge-pull-request-by-fast-forward'
import { XAmzTargetCodeCommit20150413MergePullRequestBySquashRouter } from './x-amz-target-code-commit20150413-merge-pull-request-by-squash'
import { XAmzTargetCodeCommit20150413MergePullRequestByThreeWayRouter } from './x-amz-target-code-commit20150413-merge-pull-request-by-three-way'
import { XAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesRouter } from './x-amz-target-code-commit20150413-override-pull-request-approval-rules'
import { XAmzTargetCodeCommit20150413PostCommentForComparedCommitRouter } from './x-amz-target-code-commit20150413-post-comment-for-compared-commit'
import { XAmzTargetCodeCommit20150413PostCommentForPullRequestRouter } from './x-amz-target-code-commit20150413-post-comment-for-pull-request'
import { XAmzTargetCodeCommit20150413PostCommentReplyRouter } from './x-amz-target-code-commit20150413-post-comment-reply'
import { XAmzTargetCodeCommit20150413PutCommentReactionRouter } from './x-amz-target-code-commit20150413-put-comment-reaction'
import { XAmzTargetCodeCommit20150413PutFileRouter } from './x-amz-target-code-commit20150413-put-file'
import { XAmzTargetCodeCommit20150413PutRepositoryTriggersRouter } from './x-amz-target-code-commit20150413-put-repository-triggers'
import { XAmzTargetCodeCommit20150413TagResourceRouter } from './x-amz-target-code-commit20150413-tag-resource'
import { XAmzTargetCodeCommit20150413TestRepositoryTriggersRouter } from './x-amz-target-code-commit20150413-test-repository-triggers'
import { XAmzTargetCodeCommit20150413UntagResourceRouter } from './x-amz-target-code-commit20150413-untag-resource'
import { XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentRouter } from './x-amz-target-code-commit20150413-update-approval-rule-template-content'
import { XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionRouter } from './x-amz-target-code-commit20150413-update-approval-rule-template-description'
import { XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameRouter } from './x-amz-target-code-commit20150413-update-approval-rule-template-name'
import { XAmzTargetCodeCommit20150413UpdateCommentRouter } from './x-amz-target-code-commit20150413-update-comment'
import { XAmzTargetCodeCommit20150413UpdateDefaultBranchRouter } from './x-amz-target-code-commit20150413-update-default-branch'
import { XAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentRouter } from './x-amz-target-code-commit20150413-update-pull-request-approval-rule-content'
import { XAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateRouter } from './x-amz-target-code-commit20150413-update-pull-request-approval-state'
import { XAmzTargetCodeCommit20150413UpdatePullRequestDescriptionRouter } from './x-amz-target-code-commit20150413-update-pull-request-description'
import { XAmzTargetCodeCommit20150413UpdatePullRequestStatusRouter } from './x-amz-target-code-commit20150413-update-pull-request-status'
import { XAmzTargetCodeCommit20150413UpdatePullRequestTitleRouter } from './x-amz-target-code-commit20150413-update-pull-request-title'
import { XAmzTargetCodeCommit20150413UpdateRepositoryDescriptionRouter } from './x-amz-target-code-commit20150413-update-repository-description'
import { XAmzTargetCodeCommit20150413UpdateRepositoryNameRouter } from './x-amz-target-code-commit20150413-update-repository-name'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepository:
    XAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryRouter,
  XAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories:
    XAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesRouter,
  XAmzTargetCodeCommit20150413BatchDescribeMergeConflicts:
    XAmzTargetCodeCommit20150413BatchDescribeMergeConflictsRouter,
  XAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories:
    XAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesRouter,
  XAmzTargetCodeCommit20150413BatchGetCommits: XAmzTargetCodeCommit20150413BatchGetCommitsRouter,
  XAmzTargetCodeCommit20150413BatchGetRepositories:
    XAmzTargetCodeCommit20150413BatchGetRepositoriesRouter,
  XAmzTargetCodeCommit20150413CreateApprovalRuleTemplate:
    XAmzTargetCodeCommit20150413CreateApprovalRuleTemplateRouter,
  XAmzTargetCodeCommit20150413CreateBranch: XAmzTargetCodeCommit20150413CreateBranchRouter,
  XAmzTargetCodeCommit20150413CreateCommit: XAmzTargetCodeCommit20150413CreateCommitRouter,
  XAmzTargetCodeCommit20150413CreatePullRequest:
    XAmzTargetCodeCommit20150413CreatePullRequestRouter,
  XAmzTargetCodeCommit20150413CreatePullRequestApprovalRule:
    XAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleRouter,
  XAmzTargetCodeCommit20150413CreateRepository: XAmzTargetCodeCommit20150413CreateRepositoryRouter,
  XAmzTargetCodeCommit20150413CreateUnreferencedMergeCommit:
    XAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitRouter,
  XAmzTargetCodeCommit20150413DeleteApprovalRuleTemplate:
    XAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateRouter,
  XAmzTargetCodeCommit20150413DeleteBranch: XAmzTargetCodeCommit20150413DeleteBranchRouter,
  XAmzTargetCodeCommit20150413DeleteCommentContent:
    XAmzTargetCodeCommit20150413DeleteCommentContentRouter,
  XAmzTargetCodeCommit20150413DeleteFile: XAmzTargetCodeCommit20150413DeleteFileRouter,
  XAmzTargetCodeCommit20150413DeletePullRequestApprovalRule:
    XAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleRouter,
  XAmzTargetCodeCommit20150413DeleteRepository: XAmzTargetCodeCommit20150413DeleteRepositoryRouter,
  XAmzTargetCodeCommit20150413DescribeMergeConflicts:
    XAmzTargetCodeCommit20150413DescribeMergeConflictsRouter,
  XAmzTargetCodeCommit20150413DescribePullRequestEvents:
    XAmzTargetCodeCommit20150413DescribePullRequestEventsRouter,
  XAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepository:
    XAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryRouter,
  XAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRules:
    XAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesRouter,
  XAmzTargetCodeCommit20150413GetApprovalRuleTemplate:
    XAmzTargetCodeCommit20150413GetApprovalRuleTemplateRouter,
  XAmzTargetCodeCommit20150413GetBlob: XAmzTargetCodeCommit20150413GetBlobRouter,
  XAmzTargetCodeCommit20150413GetBranch: XAmzTargetCodeCommit20150413GetBranchRouter,
  XAmzTargetCodeCommit20150413GetComment: XAmzTargetCodeCommit20150413GetCommentRouter,
  XAmzTargetCodeCommit20150413GetCommentReactions:
    XAmzTargetCodeCommit20150413GetCommentReactionsRouter,
  XAmzTargetCodeCommit20150413GetCommentsForComparedCommit:
    XAmzTargetCodeCommit20150413GetCommentsForComparedCommitRouter,
  XAmzTargetCodeCommit20150413GetCommentsForPullRequest:
    XAmzTargetCodeCommit20150413GetCommentsForPullRequestRouter,
  XAmzTargetCodeCommit20150413GetCommit: XAmzTargetCodeCommit20150413GetCommitRouter,
  XAmzTargetCodeCommit20150413GetDifferences: XAmzTargetCodeCommit20150413GetDifferencesRouter,
  XAmzTargetCodeCommit20150413GetFile: XAmzTargetCodeCommit20150413GetFileRouter,
  XAmzTargetCodeCommit20150413GetFolder: XAmzTargetCodeCommit20150413GetFolderRouter,
  XAmzTargetCodeCommit20150413GetMergeCommit: XAmzTargetCodeCommit20150413GetMergeCommitRouter,
  XAmzTargetCodeCommit20150413GetMergeConflicts:
    XAmzTargetCodeCommit20150413GetMergeConflictsRouter,
  XAmzTargetCodeCommit20150413GetMergeOptions: XAmzTargetCodeCommit20150413GetMergeOptionsRouter,
  XAmzTargetCodeCommit20150413GetPullRequest: XAmzTargetCodeCommit20150413GetPullRequestRouter,
  XAmzTargetCodeCommit20150413GetPullRequestApprovalStates:
    XAmzTargetCodeCommit20150413GetPullRequestApprovalStatesRouter,
  XAmzTargetCodeCommit20150413GetPullRequestOverrideState:
    XAmzTargetCodeCommit20150413GetPullRequestOverrideStateRouter,
  XAmzTargetCodeCommit20150413GetRepository: XAmzTargetCodeCommit20150413GetRepositoryRouter,
  XAmzTargetCodeCommit20150413GetRepositoryTriggers:
    XAmzTargetCodeCommit20150413GetRepositoryTriggersRouter,
  XAmzTargetCodeCommit20150413ListApprovalRuleTemplates:
    XAmzTargetCodeCommit20150413ListApprovalRuleTemplatesRouter,
  XAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository:
    XAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryRouter,
  XAmzTargetCodeCommit20150413ListBranches: XAmzTargetCodeCommit20150413ListBranchesRouter,
  XAmzTargetCodeCommit20150413ListPullRequests: XAmzTargetCodeCommit20150413ListPullRequestsRouter,
  XAmzTargetCodeCommit20150413ListRepositories: XAmzTargetCodeCommit20150413ListRepositoriesRouter,
  XAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate:
    XAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateRouter,
  XAmzTargetCodeCommit20150413ListTagsForResource:
    XAmzTargetCodeCommit20150413ListTagsForResourceRouter,
  XAmzTargetCodeCommit20150413MergeBranchesByFastForward:
    XAmzTargetCodeCommit20150413MergeBranchesByFastForwardRouter,
  XAmzTargetCodeCommit20150413MergeBranchesBySquash:
    XAmzTargetCodeCommit20150413MergeBranchesBySquashRouter,
  XAmzTargetCodeCommit20150413MergeBranchesByThreeWay:
    XAmzTargetCodeCommit20150413MergeBranchesByThreeWayRouter,
  XAmzTargetCodeCommit20150413MergePullRequestByFastForward:
    XAmzTargetCodeCommit20150413MergePullRequestByFastForwardRouter,
  XAmzTargetCodeCommit20150413MergePullRequestBySquash:
    XAmzTargetCodeCommit20150413MergePullRequestBySquashRouter,
  XAmzTargetCodeCommit20150413MergePullRequestByThreeWay:
    XAmzTargetCodeCommit20150413MergePullRequestByThreeWayRouter,
  XAmzTargetCodeCommit20150413OverridePullRequestApprovalRules:
    XAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesRouter,
  XAmzTargetCodeCommit20150413PostCommentForComparedCommit:
    XAmzTargetCodeCommit20150413PostCommentForComparedCommitRouter,
  XAmzTargetCodeCommit20150413PostCommentForPullRequest:
    XAmzTargetCodeCommit20150413PostCommentForPullRequestRouter,
  XAmzTargetCodeCommit20150413PostCommentReply: XAmzTargetCodeCommit20150413PostCommentReplyRouter,
  XAmzTargetCodeCommit20150413PutCommentReaction:
    XAmzTargetCodeCommit20150413PutCommentReactionRouter,
  XAmzTargetCodeCommit20150413PutFile: XAmzTargetCodeCommit20150413PutFileRouter,
  XAmzTargetCodeCommit20150413PutRepositoryTriggers:
    XAmzTargetCodeCommit20150413PutRepositoryTriggersRouter,
  XAmzTargetCodeCommit20150413TagResource: XAmzTargetCodeCommit20150413TagResourceRouter,
  XAmzTargetCodeCommit20150413TestRepositoryTriggers:
    XAmzTargetCodeCommit20150413TestRepositoryTriggersRouter,
  XAmzTargetCodeCommit20150413UntagResource: XAmzTargetCodeCommit20150413UntagResourceRouter,
  XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContent:
    XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentRouter,
  XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescription:
    XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionRouter,
  XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateName:
    XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameRouter,
  XAmzTargetCodeCommit20150413UpdateComment: XAmzTargetCodeCommit20150413UpdateCommentRouter,
  XAmzTargetCodeCommit20150413UpdateDefaultBranch:
    XAmzTargetCodeCommit20150413UpdateDefaultBranchRouter,
  XAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContent:
    XAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentRouter,
  XAmzTargetCodeCommit20150413UpdatePullRequestApprovalState:
    XAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateRouter,
  XAmzTargetCodeCommit20150413UpdatePullRequestDescription:
    XAmzTargetCodeCommit20150413UpdatePullRequestDescriptionRouter,
  XAmzTargetCodeCommit20150413UpdatePullRequestStatus:
    XAmzTargetCodeCommit20150413UpdatePullRequestStatusRouter,
  XAmzTargetCodeCommit20150413UpdatePullRequestTitle:
    XAmzTargetCodeCommit20150413UpdatePullRequestTitleRouter,
  XAmzTargetCodeCommit20150413UpdateRepositoryDescription:
    XAmzTargetCodeCommit20150413UpdateRepositoryDescriptionRouter,
  XAmzTargetCodeCommit20150413UpdateRepositoryName:
    XAmzTargetCodeCommit20150413UpdateRepositoryNameRouter,
})
