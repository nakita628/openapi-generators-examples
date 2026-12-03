import { initTRPC } from '@trpc/server'
import { XAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareRouter } from './x-amz-target-aws242-service-catalog-service-accept-portfolio-share'
import { XAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceRouter } from './x-amz-target-aws242-service-catalog-service-associate-budget-with-resource'
import { XAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioRouter } from './x-amz-target-aws242-service-catalog-service-associate-principal-with-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioRouter } from './x-amz-target-aws242-service-catalog-service-associate-product-with-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-associate-service-action-with-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceRouter } from './x-amz-target-aws242-service-catalog-service-associate-tag-option-with-resource'
import { XAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-batch-associate-service-action-with-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-batch-disassociate-service-action-from-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceCopyProductRouter } from './x-amz-target-aws242-service-catalog-service-copy-product'
import { XAmzTargetAWS242ServiceCatalogServiceCreateConstraintRouter } from './x-amz-target-aws242-service-catalog-service-create-constraint'
import { XAmzTargetAWS242ServiceCatalogServiceCreatePortfolioRouter } from './x-amz-target-aws242-service-catalog-service-create-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareRouter } from './x-amz-target-aws242-service-catalog-service-create-portfolio-share'
import { XAmzTargetAWS242ServiceCatalogServiceCreateProductRouter } from './x-amz-target-aws242-service-catalog-service-create-product'
import { XAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanRouter } from './x-amz-target-aws242-service-catalog-service-create-provisioned-product-plan'
import { XAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-create-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceCreateServiceActionRouter } from './x-amz-target-aws242-service-catalog-service-create-service-action'
import { XAmzTargetAWS242ServiceCatalogServiceCreateTagOptionRouter } from './x-amz-target-aws242-service-catalog-service-create-tag-option'
import { XAmzTargetAWS242ServiceCatalogServiceDeleteConstraintRouter } from './x-amz-target-aws242-service-catalog-service-delete-constraint'
import { XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioRouter } from './x-amz-target-aws242-service-catalog-service-delete-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareRouter } from './x-amz-target-aws242-service-catalog-service-delete-portfolio-share'
import { XAmzTargetAWS242ServiceCatalogServiceDeleteProductRouter } from './x-amz-target-aws242-service-catalog-service-delete-product'
import { XAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanRouter } from './x-amz-target-aws242-service-catalog-service-delete-provisioned-product-plan'
import { XAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-delete-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionRouter } from './x-amz-target-aws242-service-catalog-service-delete-service-action'
import { XAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionRouter } from './x-amz-target-aws242-service-catalog-service-delete-tag-option'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeConstraintRouter } from './x-amz-target-aws242-service-catalog-service-describe-constraint'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusRouter } from './x-amz-target-aws242-service-catalog-service-describe-copy-product-status'
import { XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioRouter } from './x-amz-target-aws242-service-catalog-service-describe-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusRouter } from './x-amz-target-aws242-service-catalog-service-describe-portfolio-share-status'
import { XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesRouter } from './x-amz-target-aws242-service-catalog-service-describe-portfolio-shares'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeProductRouter } from './x-amz-target-aws242-service-catalog-service-describe-product'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminRouter } from './x-amz-target-aws242-service-catalog-service-describe-product-as-admin'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeProductViewRouter } from './x-amz-target-aws242-service-catalog-service-describe-product-view'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductRouter } from './x-amz-target-aws242-service-catalog-service-describe-provisioned-product'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanRouter } from './x-amz-target-aws242-service-catalog-service-describe-provisioned-product-plan'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-describe-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersRouter } from './x-amz-target-aws242-service-catalog-service-describe-provisioning-parameters'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeRecordRouter } from './x-amz-target-aws242-service-catalog-service-describe-record'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionRouter } from './x-amz-target-aws242-service-catalog-service-describe-service-action'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersRouter } from './x-amz-target-aws242-service-catalog-service-describe-service-action-execution-parameters'
import { XAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionRouter } from './x-amz-target-aws242-service-catalog-service-describe-tag-option'
import { XAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessRouter } from './x-amz-target-aws242-service-catalog-service-disable-aws-organizations-access'
import { XAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceRouter } from './x-amz-target-aws242-service-catalog-service-disassociate-budget-from-resource'
import { XAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioRouter } from './x-amz-target-aws242-service-catalog-service-disassociate-principal-from-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioRouter } from './x-amz-target-aws242-service-catalog-service-disassociate-product-from-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-disassociate-service-action-from-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceRouter } from './x-amz-target-aws242-service-catalog-service-disassociate-tag-option-from-resource'
import { XAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessRouter } from './x-amz-target-aws242-service-catalog-service-enable-aws-organizations-access'
import { XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanRouter } from './x-amz-target-aws242-service-catalog-service-execute-provisioned-product-plan'
import { XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionRouter } from './x-amz-target-aws242-service-catalog-service-execute-provisioned-product-service-action'
import { XAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusRouter } from './x-amz-target-aws242-service-catalog-service-get-aws-organizations-access-status'
import { XAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsRouter } from './x-amz-target-aws242-service-catalog-service-get-provisioned-product-outputs'
import { XAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductRouter } from './x-amz-target-aws242-service-catalog-service-import-as-provisioned-product'
import { XAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesRouter } from './x-amz-target-aws242-service-catalog-service-list-accepted-portfolio-shares'
import { XAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceRouter } from './x-amz-target-aws242-service-catalog-service-list-budgets-for-resource'
import { XAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioRouter } from './x-amz-target-aws242-service-catalog-service-list-constraints-for-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceListLaunchPathsRouter } from './x-amz-target-aws242-service-catalog-service-list-launch-paths'
import { XAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessRouter } from './x-amz-target-aws242-service-catalog-service-list-organization-portfolio-access'
import { XAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessRouter } from './x-amz-target-aws242-service-catalog-service-list-portfolio-access'
import { XAmzTargetAWS242ServiceCatalogServiceListPortfoliosRouter } from './x-amz-target-aws242-service-catalog-service-list-portfolios'
import { XAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductRouter } from './x-amz-target-aws242-service-catalog-service-list-portfolios-for-product'
import { XAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioRouter } from './x-amz-target-aws242-service-catalog-service-list-principals-for-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansRouter } from './x-amz-target-aws242-service-catalog-service-list-provisioned-product-plans'
import { XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsRouter } from './x-amz-target-aws242-service-catalog-service-list-provisioning-artifacts'
import { XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionRouter } from './x-amz-target-aws242-service-catalog-service-list-provisioning-artifacts-for-service-action'
import { XAmzTargetAWS242ServiceCatalogServiceListRecordHistoryRouter } from './x-amz-target-aws242-service-catalog-service-list-record-history'
import { XAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionRouter } from './x-amz-target-aws242-service-catalog-service-list-resources-for-tag-option'
import { XAmzTargetAWS242ServiceCatalogServiceListServiceActionsRouter } from './x-amz-target-aws242-service-catalog-service-list-service-actions'
import { XAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-list-service-actions-for-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductRouter } from './x-amz-target-aws242-service-catalog-service-list-stack-instances-for-provisioned-product'
import { XAmzTargetAWS242ServiceCatalogServiceListTagOptionsRouter } from './x-amz-target-aws242-service-catalog-service-list-tag-options'
import { XAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultRouter } from './x-amz-target-aws242-service-catalog-service-notify-provision-product-engine-workflow-result'
import { XAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultRouter } from './x-amz-target-aws242-service-catalog-service-notify-terminate-provisioned-product-engine-workflow-result'
import { XAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultRouter } from './x-amz-target-aws242-service-catalog-service-notify-update-provisioned-product-engine-workflow-result'
import { XAmzTargetAWS242ServiceCatalogServiceProvisionProductRouter } from './x-amz-target-aws242-service-catalog-service-provision-product'
import { XAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareRouter } from './x-amz-target-aws242-service-catalog-service-reject-portfolio-share'
import { XAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsRouter } from './x-amz-target-aws242-service-catalog-service-scan-provisioned-products'
import { XAmzTargetAWS242ServiceCatalogServiceSearchProductsRouter } from './x-amz-target-aws242-service-catalog-service-search-products'
import { XAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminRouter } from './x-amz-target-aws242-service-catalog-service-search-products-as-admin'
import { XAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsRouter } from './x-amz-target-aws242-service-catalog-service-search-provisioned-products'
import { XAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductRouter } from './x-amz-target-aws242-service-catalog-service-terminate-provisioned-product'
import { XAmzTargetAWS242ServiceCatalogServiceUpdateConstraintRouter } from './x-amz-target-aws242-service-catalog-service-update-constraint'
import { XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioRouter } from './x-amz-target-aws242-service-catalog-service-update-portfolio'
import { XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareRouter } from './x-amz-target-aws242-service-catalog-service-update-portfolio-share'
import { XAmzTargetAWS242ServiceCatalogServiceUpdateProductRouter } from './x-amz-target-aws242-service-catalog-service-update-product'
import { XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductRouter } from './x-amz-target-aws242-service-catalog-service-update-provisioned-product'
import { XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesRouter } from './x-amz-target-aws242-service-catalog-service-update-provisioned-product-properties'
import { XAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactRouter } from './x-amz-target-aws242-service-catalog-service-update-provisioning-artifact'
import { XAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionRouter } from './x-amz-target-aws242-service-catalog-service-update-service-action'
import { XAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionRouter } from './x-amz-target-aws242-service-catalog-service-update-tag-option'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShare:
    XAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareRouter,
  XAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResource:
    XAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceRouter,
  XAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolio:
    XAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio:
    XAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResource:
    XAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceRouter,
  XAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceCopyProduct:
    XAmzTargetAWS242ServiceCatalogServiceCopyProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceCreateConstraint:
    XAmzTargetAWS242ServiceCatalogServiceCreateConstraintRouter,
  XAmzTargetAWS242ServiceCatalogServiceCreatePortfolio:
    XAmzTargetAWS242ServiceCatalogServiceCreatePortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShare:
    XAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareRouter,
  XAmzTargetAWS242ServiceCatalogServiceCreateProduct:
    XAmzTargetAWS242ServiceCatalogServiceCreateProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlan:
    XAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanRouter,
  XAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceCreateServiceAction:
    XAmzTargetAWS242ServiceCatalogServiceCreateServiceActionRouter,
  XAmzTargetAWS242ServiceCatalogServiceCreateTagOption:
    XAmzTargetAWS242ServiceCatalogServiceCreateTagOptionRouter,
  XAmzTargetAWS242ServiceCatalogServiceDeleteConstraint:
    XAmzTargetAWS242ServiceCatalogServiceDeleteConstraintRouter,
  XAmzTargetAWS242ServiceCatalogServiceDeletePortfolio:
    XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShare:
    XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareRouter,
  XAmzTargetAWS242ServiceCatalogServiceDeleteProduct:
    XAmzTargetAWS242ServiceCatalogServiceDeleteProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlan:
    XAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanRouter,
  XAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceDeleteServiceAction:
    XAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionRouter,
  XAmzTargetAWS242ServiceCatalogServiceDeleteTagOption:
    XAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeConstraint:
    XAmzTargetAWS242ServiceCatalogServiceDescribeConstraintRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatus:
    XAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribePortfolio:
    XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatus:
    XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShares:
    XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeProduct:
    XAmzTargetAWS242ServiceCatalogServiceDescribeProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin:
    XAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeProductView:
    XAmzTargetAWS242ServiceCatalogServiceDescribeProductViewRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProduct:
    XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan:
    XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParameters:
    XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeRecord:
    XAmzTargetAWS242ServiceCatalogServiceDescribeRecordRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeServiceAction:
    XAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParameters:
    XAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersRouter,
  XAmzTargetAWS242ServiceCatalogServiceDescribeTagOption:
    XAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionRouter,
  XAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccess:
    XAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessRouter,
  XAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource:
    XAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceRouter,
  XAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolio:
    XAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolio:
    XAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource:
    XAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceRouter,
  XAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccess:
    XAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessRouter,
  XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlan:
    XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanRouter,
  XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction:
    XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionRouter,
  XAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatus:
    XAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusRouter,
  XAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputs:
    XAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsRouter,
  XAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProduct:
    XAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioShares:
    XAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesRouter,
  XAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource:
    XAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceRouter,
  XAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolio:
    XAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceListLaunchPaths:
    XAmzTargetAWS242ServiceCatalogServiceListLaunchPathsRouter,
  XAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccess:
    XAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessRouter,
  XAmzTargetAWS242ServiceCatalogServiceListPortfolioAccess:
    XAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessRouter,
  XAmzTargetAWS242ServiceCatalogServiceListPortfolios:
    XAmzTargetAWS242ServiceCatalogServiceListPortfoliosRouter,
  XAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProduct:
    XAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolio:
    XAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlans:
    XAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansRouter,
  XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifacts:
    XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsRouter,
  XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceAction:
    XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionRouter,
  XAmzTargetAWS242ServiceCatalogServiceListRecordHistory:
    XAmzTargetAWS242ServiceCatalogServiceListRecordHistoryRouter,
  XAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOption:
    XAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionRouter,
  XAmzTargetAWS242ServiceCatalogServiceListServiceActions:
    XAmzTargetAWS242ServiceCatalogServiceListServiceActionsRouter,
  XAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct:
    XAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceListTagOptions:
    XAmzTargetAWS242ServiceCatalogServiceListTagOptionsRouter,
  XAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult:
    XAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultRouter,
  XAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResult:
    XAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultRouter,
  XAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResult:
    XAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultRouter,
  XAmzTargetAWS242ServiceCatalogServiceProvisionProduct:
    XAmzTargetAWS242ServiceCatalogServiceProvisionProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShare:
    XAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareRouter,
  XAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts:
    XAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsRouter,
  XAmzTargetAWS242ServiceCatalogServiceSearchProducts:
    XAmzTargetAWS242ServiceCatalogServiceSearchProductsRouter,
  XAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdmin:
    XAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminRouter,
  XAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProducts:
    XAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsRouter,
  XAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct:
    XAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdateConstraint:
    XAmzTargetAWS242ServiceCatalogServiceUpdateConstraintRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolio:
    XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShare:
    XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdateProduct:
    XAmzTargetAWS242ServiceCatalogServiceUpdateProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProduct:
    XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductProperties:
    XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact:
    XAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdateServiceAction:
    XAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionRouter,
  XAmzTargetAWS242ServiceCatalogServiceUpdateTagOption:
    XAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionRouter,
})
