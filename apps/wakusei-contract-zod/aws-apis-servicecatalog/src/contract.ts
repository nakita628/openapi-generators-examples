import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  AcceptPortfolioShareInputSchema,
  AcceptPortfolioShareOutputSchema,
  AccessLevelFilterSchema,
  AssociateBudgetWithResourceInputSchema,
  AssociateBudgetWithResourceOutputSchema,
  AssociatePrincipalWithPortfolioInputSchema,
  AssociatePrincipalWithPortfolioOutputSchema,
  AssociateProductWithPortfolioInputSchema,
  AssociateProductWithPortfolioOutputSchema,
  AssociateServiceActionWithProvisioningArtifactInputSchema,
  AssociateServiceActionWithProvisioningArtifactOutputSchema,
  AssociateTagOptionWithResourceInputSchema,
  AssociateTagOptionWithResourceOutputSchema,
  BatchAssociateServiceActionWithProvisioningArtifactInputSchema,
  BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactInputSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema,
  CopyProductInputSchema,
  CopyProductOutputSchema,
  CreateConstraintInputSchema,
  CreateConstraintOutputSchema,
  CreatePortfolioInputSchema,
  CreatePortfolioOutputSchema,
  CreatePortfolioShareInputSchema,
  CreatePortfolioShareOutputSchema,
  CreateProductInputSchema,
  CreateProductOutputSchema,
  CreateProvisionedProductPlanInputSchema,
  CreateProvisionedProductPlanOutputSchema,
  CreateProvisioningArtifactInputSchema,
  CreateProvisioningArtifactOutputSchema,
  CreateServiceActionInputSchema,
  CreateServiceActionOutputSchema,
  CreateTagOptionInputSchema,
  CreateTagOptionOutputSchema,
  DeleteConstraintInputSchema,
  DeleteConstraintOutputSchema,
  DeletePortfolioInputSchema,
  DeletePortfolioOutputSchema,
  DeletePortfolioShareInputSchema,
  DeletePortfolioShareOutputSchema,
  DeleteProductInputSchema,
  DeleteProductOutputSchema,
  DeleteProvisionedProductPlanInputSchema,
  DeleteProvisionedProductPlanOutputSchema,
  DeleteProvisioningArtifactInputSchema,
  DeleteProvisioningArtifactOutputSchema,
  DeleteServiceActionInputSchema,
  DeleteServiceActionOutputSchema,
  DeleteTagOptionInputSchema,
  DeleteTagOptionOutputSchema,
  DescribeConstraintInputSchema,
  DescribeConstraintOutputSchema,
  DescribeCopyProductStatusInputSchema,
  DescribeCopyProductStatusOutputSchema,
  DescribePortfolioInputSchema,
  DescribePortfolioOutputSchema,
  DescribePortfolioShareStatusInputSchema,
  DescribePortfolioShareStatusOutputSchema,
  DescribePortfolioShareTypeSchema,
  DescribePortfolioSharesOutputSchema,
  DescribeProductAsAdminInputSchema,
  DescribeProductAsAdminOutputSchema,
  DescribeProductInputSchema,
  DescribeProductOutputSchema,
  DescribeProductViewInputSchema,
  DescribeProductViewOutputSchema,
  DescribeProvisionedProductInputSchema,
  DescribeProvisionedProductOutputSchema,
  DescribeProvisionedProductPlanInputSchema,
  DescribeProvisionedProductPlanOutputSchema,
  DescribeProvisioningArtifactInputSchema,
  DescribeProvisioningArtifactOutputSchema,
  DescribeProvisioningParametersInputSchema,
  DescribeProvisioningParametersOutputSchema,
  DescribeRecordInputSchema,
  DescribeRecordOutputSchema,
  DescribeServiceActionExecutionParametersInputSchema,
  DescribeServiceActionExecutionParametersOutputSchema,
  DescribeServiceActionInputSchema,
  DescribeServiceActionOutputSchema,
  DescribeTagOptionInputSchema,
  DescribeTagOptionOutputSchema,
  DisableAWSOrganizationsAccessInputSchema,
  DisableAWSOrganizationsAccessOutputSchema,
  DisassociateBudgetFromResourceInputSchema,
  DisassociateBudgetFromResourceOutputSchema,
  DisassociatePrincipalFromPortfolioInputSchema,
  DisassociatePrincipalFromPortfolioOutputSchema,
  DisassociateProductFromPortfolioInputSchema,
  DisassociateProductFromPortfolioOutputSchema,
  DisassociateServiceActionFromProvisioningArtifactInputSchema,
  DisassociateServiceActionFromProvisioningArtifactOutputSchema,
  DisassociateTagOptionFromResourceInputSchema,
  DisassociateTagOptionFromResourceOutputSchema,
  EnableAWSOrganizationsAccessInputSchema,
  EnableAWSOrganizationsAccessOutputSchema,
  ExecuteProvisionedProductPlanInputSchema,
  ExecuteProvisionedProductPlanOutputSchema,
  ExecuteProvisionedProductServiceActionInputSchema,
  ExecuteProvisionedProductServiceActionOutputSchema,
  GetAWSOrganizationsAccessStatusInputSchema,
  GetAWSOrganizationsAccessStatusOutputSchema,
  GetProvisionedProductOutputsOutputSchema,
  IdSchema,
  ImportAsProvisionedProductInputSchema,
  ImportAsProvisionedProductOutputSchema,
  ListAcceptedPortfolioSharesOutputSchema,
  ListBudgetsForResourceOutputSchema,
  ListConstraintsForPortfolioOutputSchema,
  ListLaunchPathsOutputSchema,
  ListOrganizationPortfolioAccessOutputSchema,
  ListPortfolioAccessOutputSchema,
  ListPortfoliosForProductOutputSchema,
  ListPortfoliosOutputSchema,
  ListPrincipalsForPortfolioOutputSchema,
  ListProvisionedProductPlansInputSchema,
  ListProvisionedProductPlansOutputSchema,
  ListProvisioningArtifactsForServiceActionOutputSchema,
  ListProvisioningArtifactsInputSchema,
  ListProvisioningArtifactsOutputSchema,
  ListRecordHistoryInputSchema,
  ListRecordHistoryOutputSchema,
  ListResourcesForTagOptionOutputSchema,
  ListServiceActionsForProvisioningArtifactOutputSchema,
  ListServiceActionsOutputSchema,
  ListStackInstancesForProvisionedProductInputSchema,
  ListStackInstancesForProvisionedProductOutputSchema,
  ListTagOptionsFiltersSchema,
  ListTagOptionsOutputSchema,
  NotifyProvisionProductEngineWorkflowResultInputSchema,
  NotifyProvisionProductEngineWorkflowResultOutputSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema,
  OrganizationNodeTypeSchema,
  OutputKeysSchema,
  PortfolioShareTypeSchema,
  ProductSourceSchema,
  ProductViewFiltersSchema,
  ProductViewSortBySchema,
  ProvisionProductInputSchema,
  ProvisionProductOutputSchema,
  ProvisionedProductFiltersSchema,
  ProvisionedProductNameSchema,
  RejectPortfolioShareInputSchema,
  RejectPortfolioShareOutputSchema,
  ResourceTypeSchema,
  ScanProvisionedProductsInputSchema,
  ScanProvisionedProductsOutputSchema,
  SearchProductsAsAdminOutputSchema,
  SearchProductsOutputSchema,
  SearchProvisionedProductsOutputSchema,
  SortFieldSchema,
  SortOrderSchema,
  TagOptionIdSchema,
  TerminateProvisionedProductInputSchema,
  TerminateProvisionedProductOutputSchema,
  UpdateConstraintInputSchema,
  UpdateConstraintOutputSchema,
  UpdatePortfolioInputSchema,
  UpdatePortfolioOutputSchema,
  UpdatePortfolioShareInputSchema,
  UpdatePortfolioShareOutputSchema,
  UpdateProductInputSchema,
  UpdateProductOutputSchema,
  UpdateProvisionedProductInputSchema,
  UpdateProvisionedProductOutputSchema,
  UpdateProvisionedProductPropertiesInputSchema,
  UpdateProvisionedProductPropertiesOutputSchema,
  UpdateProvisioningArtifactInputSchema,
  UpdateProvisioningArtifactOutputSchema,
  UpdateServiceActionInputSchema,
  UpdateServiceActionOutputSchema,
  UpdateTagOptionInputSchema,
  UpdateTagOptionOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
      description: 'Accepts an offer to share the specified portfolio.',
      successDescription: 'Success',
    })
    .input(AcceptPortfolioShareInputSchema)
    .output(AcceptPortfolioShareOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
      description: 'Associates the specified budget with the specified resource.',
      successDescription: 'Success',
    })
    .input(AssociateBudgetWithResourceInputSchema)
    .output(AssociateBudgetWithResourceOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio',
      description:
        '<p>Associates the specified principal ARN with the specified portfolio.</p> <p>If you share the portfolio with principal name sharing enabled, the <code>PrincipalARN</code> association is included in the share. </p> <p>The <code>PortfolioID</code>, <code>PrincipalARN</code>, and <code>PrincipalType</code> parameters are required. </p> <p>You can associate a maximum of 10 Principals with a portfolio using <code>PrincipalType</code> as <code>IAM_PATTERN</code> </p> <note> <p>When you associate a principal with portfolio, a potential privilege escalation path may occur when that portfolio is then shared with other accounts. For a user in a recipient account who is <i>not</i> an Service Catalog Admin, but still has the ability to create Principals (Users/Groups/Roles), that user could create a role that matches a principal name association for the portfolio. Although this user may not know which principal names are associated through Service Catalog, they may be able to guess the user. If this potential escalation path is a concern, then Service Catalog recommends using <code>PrincipalType</code> as <code>IAM</code>. With this configuration, the <code>PrincipalARN</code> must already exist in the recipient account before it can be associated. </p> </note>',
      successDescription: 'Success',
    })
    .input(AssociatePrincipalWithPortfolioInputSchema)
    .output(AssociatePrincipalWithPortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio',
      description:
        '<p>Associates the specified product with the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      successDescription: 'Success',
    })
    .input(AssociateProductWithPortfolioInputSchema)
    .output(AssociateProductWithPortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
      description: 'Associates a self-service action with a provisioning artifact.',
      successDescription: 'Success',
    })
    .input(AssociateServiceActionWithProvisioningArtifactInputSchema)
    .output(AssociateServiceActionWithProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
      description: 'Associate the specified TagOption with the specified portfolio or product.',
      successDescription: 'Success',
    })
    .input(AssociateTagOptionWithResourceInputSchema)
    .output(AssociateTagOptionWithResourceOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
      description: 'Associates multiple self-service actions with provisioning artifacts.',
      successDescription: 'Success',
    })
    .input(BatchAssociateServiceActionWithProvisioningArtifactInputSchema)
    .output(BatchAssociateServiceActionWithProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifact:
    oc
      .route({
        method: 'POST',
        path: '/#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
        description:
          'Disassociates a batch of self-service actions from the specified provisioning artifact.',
        successDescription: 'Success',
      })
      .input(BatchDisassociateServiceActionFromProvisioningArtifactInputSchema)
      .output(BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCopyProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct',
      description:
        '<p>Copies the specified source product to the specified target product or a new product.</p> <p>You can copy a product to the same account or another account. You can copy a product to the same Region or another Region. If you copy a product to another account, you must first share the product in a portfolio using <a>CreatePortfolioShare</a>.</p> <p>This operation is performed asynchronously. To track the progress of the operation, use <a>DescribeCopyProductStatus</a>.</p>',
      successDescription: 'Success',
    })
    .input(CopyProductInputSchema)
    .output(CopyProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCreateConstraint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint',
      description:
        '<p>Creates a constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      successDescription: 'Success',
    })
    .input(CreateConstraintInputSchema)
    .output(CreateConstraintOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio',
      description:
        '<p>Creates a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      successDescription: 'Success',
    })
    .input(CreatePortfolioInputSchema)
    .output(CreatePortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare',
      description:
        "<p>Shares the specified portfolio with the specified account or organization node. Shares to an organization node can only be created by the management account of an organization or by a delegated administrator. You can share portfolios to an organization, an organizational unit, or a specific account.</p> <p>Note that if a delegated admin is de-registered, they can no longer create portfolio shares.</p> <p> <code>AWSOrganizationsAccess</code> must be enabled in order to create a portfolio share to an organization node.</p> <p>You can't share a shared resource, including portfolios that contain a shared product.</p> <p>If the portfolio share with the specified account or organization node already exists, this action will have no effect and will not return an error. To update an existing share, you must use the <code> UpdatePortfolioShare</code> API instead. </p> <note> <p>When you associate a principal with portfolio, a potential privilege escalation path may occur when that portfolio is then shared with other accounts. For a user in a recipient account who is <i>not</i> an Service Catalog Admin, but still has the ability to create Principals (Users/Groups/Roles), that user could create a role that matches a principal name association for the portfolio. Although this user may not know which principal names are associated through Service Catalog, they may be able to guess the user. If this potential escalation path is a concern, then Service Catalog recommends using <code>PrincipalType</code> as <code>IAM</code>. With this configuration, the <code>PrincipalARN</code> must already exist in the recipient account before it can be associated. </p> </note>",
      successDescription: 'Success',
    })
    .input(CreatePortfolioShareInputSchema)
    .output(CreatePortfolioShareOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCreateProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct',
      description:
        '<p>Creates a product.</p> <p>A delegated admin is authorized to invoke this command.</p> <p>The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> IAM policy permission. This policy permission is required when using the <code>ImportFromPhysicalId</code> template source in the information data section.</p>',
      successDescription: 'Success',
    })
    .input(CreateProductInputSchema)
    .output(CreateProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan',
      description:
        '<p>Creates a plan.</p> <p>A plan includes the list of resources to be created (when provisioning a new product) or modified (when updating a provisioned product) when the plan is executed.</p> <p>You can create one plan for each provisioned product. To create a plan for an existing provisioned product, the product status must be AVAILABLE or TAINTED.</p> <p>To view the resource changes in the change set, use <a>DescribeProvisionedProductPlan</a>. To create or modify the provisioned product, use <a>ExecuteProvisionedProductPlan</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateProvisionedProductPlanInputSchema)
    .output(CreateProvisionedProductPlanOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact',
      description:
        '<p>Creates a provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot create a provisioning artifact for a product that was shared with you.</p> <p>The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> IAM policy permission. This policy permission is required when using the <code>ImportFromPhysicalId</code> template source in the information data section.</p>',
      successDescription: 'Success',
    })
    .input(CreateProvisioningArtifactInputSchema)
    .output(CreateProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCreateServiceAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
      description: 'Creates a self-service action.',
      successDescription: 'Success',
    })
    .input(CreateServiceActionInputSchema)
    .output(CreateServiceActionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceCreateTagOption: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
      description: 'Creates a TagOption.',
      successDescription: 'Success',
    })
    .input(CreateTagOptionInputSchema)
    .output(CreateTagOptionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDeleteConstraint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
      description:
        '<p>Deletes the specified constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      successDescription: 'Success',
    })
    .input(DeleteConstraintInputSchema)
    .output(DeleteConstraintOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio',
      description:
        '<p>Deletes the specified portfolio.</p> <p>You cannot delete a portfolio if it was shared with you or if it has associated products, users, constraints, or shared accounts.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      successDescription: 'Success',
    })
    .input(DeletePortfolioInputSchema)
    .output(DeletePortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare',
      description:
        '<p>Stops sharing the specified portfolio with the specified account or organization node. Shares to an organization node can only be deleted by the management account of an organization or by a delegated administrator.</p> <p>Note that if a delegated admin is de-registered, portfolio shares created from that account are removed.</p>',
      successDescription: 'Success',
    })
    .input(DeletePortfolioShareInputSchema)
    .output(DeletePortfolioShareOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct',
      description:
        '<p>Deletes the specified product.</p> <p>You cannot delete a product if it was shared with you or is associated with a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      successDescription: 'Success',
    })
    .input(DeleteProductInputSchema)
    .output(DeleteProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan',
      description: 'Deletes the specified plan.',
      successDescription: 'Success',
    })
    .input(DeleteProvisionedProductPlanInputSchema)
    .output(DeleteProvisionedProductPlanOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact',
      description:
        '<p>Deletes the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot delete a provisioning artifact associated with a product that was shared with you. You cannot delete the last provisioning artifact for a product, because a product must have at least one provisioning artifact.</p>',
      successDescription: 'Success',
    })
    .input(DeleteProvisioningArtifactInputSchema)
    .output(DeleteProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDeleteServiceAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
      description: 'Deletes a self-service action.',
      successDescription: 'Success',
    })
    .input(DeleteServiceActionInputSchema)
    .output(DeleteServiceActionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDeleteTagOption: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
      description:
        '<p>Deletes the specified TagOption.</p> <p>You cannot delete a TagOption if it is associated with a product or portfolio.</p>',
      successDescription: 'Success',
    })
    .input(DeleteTagOptionInputSchema)
    .output(DeleteTagOptionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeConstraint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
      description: 'Gets information about the specified constraint.',
      successDescription: 'Success',
    })
    .input(DescribeConstraintInputSchema)
    .output(DescribeConstraintOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
      description: 'Gets the status of the specified copy product operation.',
      successDescription: 'Success',
    })
    .input(DescribeCopyProductStatusInputSchema)
    .output(DescribeCopyProductStatusOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
      description:
        '<p>Gets information about the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      successDescription: 'Success',
    })
    .input(DescribePortfolioInputSchema)
    .output(DescribePortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
      description:
        'Gets the status of the specified portfolio share operation. This API can only be called by the management account in the organization or by a delegated admin.',
      successDescription: 'Success',
    })
    .input(DescribePortfolioShareStatusInputSchema)
    .output(DescribePortfolioShareStatusOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShares: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares',
      description:
        '<p>Returns a summary of each of the portfolio shares that were created for the specified portfolio.</p> <p>You can use this API to determine which accounts or organizational nodes this portfolio have been shared, whether the recipient entity has imported the share, and whether TagOptions are included with the share.</p> <p>The <code>PortfolioId</code> and <code>Type</code> parameters are both required.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        PortfolioId: z.intersection(
          IdSchema,
          z
            .any()
            .meta({
              description:
                'The unique identifier of the portfolio for which shares will be retrieved.',
            }),
        ),
        Type: z.intersection(
          DescribePortfolioShareTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>The type of portfolio share to summarize. This field acts as a filter on the type of portfolio share, which can be one of the following:</p> <p>1. <code>ACCOUNT</code> - Represents an external account to account share.</p> <p>2. <code>ORGANIZATION</code> - Represents a share to an organization. This share is available to every account in the organization.</p> <p>3. <code>ORGANIZATIONAL_UNIT</code> - Represents a share to an organizational unit.</p> <p>4. <code>ORGANIZATION_MEMBER_ACCOUNT</code> - Represents a share to an account in the organization.</p>',
            }),
        ),
      }),
    )
    .output(DescribePortfolioSharesOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct',
      description:
        '<p>Gets information about the specified product.</p> <note> <p> Running this operation with administrator access results in a failure. <a>DescribeProductAsAdmin</a> should be used instead. </p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeProductInputSchema)
    .output(DescribeProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin',
      description:
        'Gets information about the specified product. This operation is run with administrator access.',
      successDescription: 'Success',
    })
    .input(DescribeProductAsAdminInputSchema)
    .output(DescribeProductAsAdminOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductView: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
      description: 'Gets information about the specified product.',
      successDescription: 'Success',
    })
    .input(DescribeProductViewInputSchema)
    .output(DescribeProductViewOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
      description: 'Gets information about the specified provisioned product.',
      successDescription: 'Success',
    })
    .input(DescribeProvisionedProductInputSchema)
    .output(DescribeProvisionedProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan',
      description: 'Gets information about the resource changes for the specified plan.',
      successDescription: 'Success',
    })
    .input(DescribeProvisionedProductPlanInputSchema)
    .output(DescribeProvisionedProductPlanOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
      description:
        'Gets information about the specified provisioning artifact (also known as a version) for the specified product.',
      successDescription: 'Success',
    })
    .input(DescribeProvisioningArtifactInputSchema)
    .output(DescribeProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters',
      description:
        '<p>Gets information about the configuration required to provision the specified product using the specified provisioning artifact.</p> <p>If the output contains a TagOption key with an empty list of values, there is a TagOption conflict for that key. The end user cannot take action to fix the conflict, and launch is not blocked. In subsequent calls to <a>ProvisionProduct</a>, do not include conflicted TagOption keys as tags, or this causes the error "Parameter validation failed: Missing required parameter in Tags[<i>N</i>]:<i>Value</i>". Tag the provisioned product with the value <code>sc-tagoption-conflict-portfolioId-productId</code>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeProvisioningParametersInputSchema)
    .output(DescribeProvisioningParametersOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeRecord: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord',
      description:
        "<p>Gets information about the specified request operation.</p> <p>Use this operation after calling a request operation (for example, <a>ProvisionProduct</a>, <a>TerminateProvisionedProduct</a>, or <a>UpdateProvisionedProduct</a>). </p> <note> <p>If a provisioned product was transferred to a new owner using <a>UpdateProvisionedProductProperties</a>, the new owner will be able to describe all past records for that product. The previous owner will no longer be able to describe the records, but will be able to use <a>ListRecordHistory</a> to see the product's history from when he was the owner.</p> </note>",
      successDescription: 'Success',
    })
    .input(DescribeRecordInputSchema)
    .output(DescribeRecordOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction',
      description: 'Describes a self-service action.',
      successDescription: 'Success',
    })
    .input(DescribeServiceActionInputSchema)
    .output(DescribeServiceActionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
      description:
        'Finds the default parameters for a specific self-service action on a specific provisioned product and returns a map of the results to the user.',
      successDescription: 'Success',
    })
    .input(DescribeServiceActionExecutionParametersInputSchema)
    .output(DescribeServiceActionExecutionParametersOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDescribeTagOption: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption',
      description: 'Gets information about the specified TagOption.',
      successDescription: 'Success',
    })
    .input(DescribeTagOptionInputSchema)
    .output(DescribeTagOptionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
      description:
        '<p>Disable portfolio sharing through the Organizations service. This command will not delete your current shares, but prevents you from creating new shares throughout your organization. Current shares are not kept in sync with your organization structure if the structure changes after calling this API. Only the management account in the organization can call this API.</p> <p>You cannot call this API if there are active delegated administrators in the organization.</p> <p>Note that a delegated administrator is not authorized to invoke <code>DisableAWSOrganizationsAccess</code>.</p> <important> <p>If you share an Service Catalog portfolio in an organization within Organizations, and then disable Organizations access for Service Catalog, the portfolio access permissions will not sync with the latest changes to the organization structure. Specifically, accounts that you removed from the organization after disabling Service Catalog access will retain access to the previously shared portfolio.</p> </important>',
      successDescription: 'Success',
    })
    .input(DisableAWSOrganizationsAccessInputSchema)
    .output(DisableAWSOrganizationsAccessOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
      description: 'Disassociates the specified budget from the specified resource.',
      successDescription: 'Success',
    })
    .input(DisassociateBudgetFromResourceInputSchema)
    .output(DisassociateBudgetFromResourceOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio',
      description:
        '<p>Disassociates a previously associated principal ARN from a specified portfolio.</p> <p>The <code>PrincipalType</code> and <code>PrincipalARN</code> must match the <code>AssociatePrincipalWithPortfolio</code> call request details. For example, to disassociate an association created with a <code>PrincipalARN</code> of <code>PrincipalType</code> IAM you must use the <code>PrincipalType</code> IAM when calling <code>DisassociatePrincipalFromPortfolio</code>. </p> <p>For portfolios that have been shared with principal name sharing enabled: after disassociating a principal, share recipient accounts will no longer be able to provision products in this portfolio using a role matching the name of the associated principal. </p>',
      successDescription: 'Success',
    })
    .input(DisassociatePrincipalFromPortfolioInputSchema)
    .output(DisassociatePrincipalFromPortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio',
      description:
        '<p>Disassociates the specified product from the specified portfolio. </p> <p>A delegated admin is authorized to invoke this command.</p>',
      successDescription: 'Success',
    })
    .input(DisassociateProductFromPortfolioInputSchema)
    .output(DisassociateProductFromPortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
      description:
        'Disassociates the specified self-service action association from the specified provisioning artifact.',
      successDescription: 'Success',
    })
    .input(DisassociateServiceActionFromProvisioningArtifactInputSchema)
    .output(DisassociateServiceActionFromProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
      description: 'Disassociates the specified TagOption from the specified resource.',
      successDescription: 'Success',
    })
    .input(DisassociateTagOptionFromResourceInputSchema)
    .output(DisassociateTagOptionFromResourceOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess',
      description:
        '<p>Enable portfolio sharing feature through Organizations. This API will allow Service Catalog to receive updates on your organization in order to sync your shares with the current structure. This API can only be called by the management account in the organization.</p> <p>When you call this API, Service Catalog calls <code>organizations:EnableAWSServiceAccess</code> on your behalf so that your shares stay in sync with any changes in your Organizations structure.</p> <p>Note that a delegated administrator is not authorized to invoke <code>EnableAWSOrganizationsAccess</code>.</p> <important> <p>If you have previously disabled Organizations access for Service Catalog, and then enable access again, the portfolio access permissions might not sync with the latest changes to the organization structure. Specifically, accounts that you removed from the organization after disabling Service Catalog access, and before you enabled access again, can retain access to the previously shared portfolio. As a result, an account that has been removed from the organization might still be able to create or manage Amazon Web Services resources when it is no longer authorized to do so. Amazon Web Services is working to resolve this issue.</p> </important>',
      successDescription: 'Success',
    })
    .input(EnableAWSOrganizationsAccessInputSchema)
    .output(EnableAWSOrganizationsAccessOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan',
      description:
        'Provisions or modifies a product based on the resource changes for the specified plan.',
      successDescription: 'Success',
    })
    .input(ExecuteProvisionedProductPlanInputSchema)
    .output(ExecuteProvisionedProductPlanOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
      description: 'Executes a self-service action against a provisioned product.',
      successDescription: 'Success',
    })
    .input(ExecuteProvisionedProductServiceActionInputSchema)
    .output(ExecuteProvisionedProductServiceActionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
      description:
        'Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin.',
      successDescription: 'Success',
    })
    .input(GetAWSOrganizationsAccessStatusInputSchema)
    .output(GetAWSOrganizationsAccessStatusOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
      description:
        'This API takes either a <code>ProvisonedProductId</code> or a <code>ProvisionedProductName</code>, along with a list of one or more output keys, and responds with the key/value pairs of those outputs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        ProvisionedProductId: z
          .intersection(
            IdSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier of the provisioned product that you want the outputs from.',
              }),
          )
          .exactOptional(),
        ProvisionedProductName: z
          .intersection(
            ProvisionedProductNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the provisioned product that you want the outputs from.',
              }),
          )
          .exactOptional(),
        OutputKeys: z
          .intersection(
            OutputKeysSchema,
            z
              .any()
              .meta({
                description:
                  'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetProvisionedProductOutputsOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct',
      description:
        "<p> Requests the import of a resource as an Service Catalog provisioned product that is associated to an Service Catalog product and provisioning artifact. Once imported, all supported governance actions are supported on the provisioned product. </p> <p> Resource import only supports CloudFormation stack ARNs. CloudFormation StackSets, and non-root nested stacks are not supported. </p> <p> The CloudFormation stack must have one of the following statuses to be imported: <code>CREATE_COMPLETE</code>, <code>UPDATE_COMPLETE</code>, <code>UPDATE_ROLLBACK_COMPLETE</code>, <code>IMPORT_COMPLETE</code>, and <code>IMPORT_ROLLBACK_COMPLETE</code>. </p> <p> Import of the resource requires that the CloudFormation stack template matches the associated Service Catalog product provisioning artifact. </p> <note> <p> When you import an existing CloudFormation stack into a portfolio, constraints that are associated with the product aren't applied during the import process. The constraints are applied after you call <code>UpdateProvisionedProduct</code> for the provisioned product. </p> </note> <p> The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> and <code>cloudformation:DescribeStacks</code> IAM policy permissions. </p>",
      successDescription: 'Success',
    })
    .input(ImportAsProvisionedProductInputSchema)
    .output(ImportAsProvisionedProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioShares: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares',
      description:
        'Lists all imported portfolios for which account-to-account shares were accepted by this account. By specifying the <code>PortfolioShareType</code>, you can list portfolios for which organizational shares were accepted by this account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        PortfolioShareType: z
          .intersection(
            PortfolioShareTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The type of shared portfolios to list. The default is to list imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - List portfolios accepted and shared via organizational sharing by the management account or delegated administrator of your organization.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Deprecated type.</p> </li> <li> <p> <code>IMPORTED</code> - List imported portfolios that have been accepted and shared through account-to-account sharing.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAcceptedPortfolioSharesOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
      description: 'Lists all the budgets associated to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        ResourceId: z.intersection(
          IdSchema,
          z.any().meta({ description: 'The resource identifier.' }),
        ),
      }),
    )
    .output(ListBudgetsForResourceOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
      description: 'Lists the constraints for the specified portfolio and product.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        PortfolioId: z.intersection(
          IdSchema,
          z.any().meta({ description: 'The portfolio identifier.' }),
        ),
        ProductId: z
          .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
          .exactOptional(),
      }),
    )
    .output(ListConstraintsForPortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListLaunchPaths: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
      description:
        '<p> Lists the paths to the specified product. A path describes how the user gets access to a specified product and is necessary when provisioning a product. A path also determines the constraints that are put on a product. A path is dependent on a specific product, porfolio, and principal. </p> <note> <p> When provisioning a product that\'s been added to a portfolio, you must grant your user, group, or role access to the portfolio. For more information, see <a href="https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_users.html">Granting users access</a> in the <i>Service Catalog User Guide</i>. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        ProductId: z.intersection(
          IdSchema,
          z.any().meta({ description: 'The product identifier.' }),
        ),
      }),
    )
    .output(ListLaunchPathsOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
      description:
        '<p>Lists the organization nodes that have access to the specified portfolio. This API can only be called by the management account in the organization or by a delegated admin.</p> <p>If a delegated admin is de-registered, they can no longer perform this operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        PortfolioId: z.intersection(
          IdSchema,
          z
            .any()
            .meta({
              description:
                'The portfolio identifier. For example, <code>port-2abcdext3y5fk</code>.',
            }),
        ),
        OrganizationNodeType: z.intersection(
          OrganizationNodeTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>The organization node type that will be returned in the output.</p> <ul> <li> <p> <code>ORGANIZATION</code> - Organization that has access to the portfolio. </p> </li> <li> <p> <code>ORGANIZATIONAL_UNIT</code> - Organizational unit that has access to the portfolio within your organization.</p> </li> <li> <p> <code>ACCOUNT</code> - Account that has access to the portfolio within your organization.</p> </li> </ul>',
            }),
        ),
      }),
    )
    .output(ListOrganizationPortfolioAccessOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
      description:
        '<p>Lists the account IDs that have access to the specified portfolio.</p> <p>A delegated admin can list the accounts that have access to the shared portfolio. Note that if a delegated admin is de-registered, they can no longer perform this operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        PortfolioId: z.intersection(
          IdSchema,
          z.any().meta({ description: 'The portfolio identifier.' }),
        ),
        OrganizationParentId: z
          .intersection(
            IdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPortfolioAccessOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolios: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
      description: 'Lists all portfolios in the catalog.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPortfoliosOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
      description: 'Lists all portfolios that the specified product is associated with.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        ProductId: z.intersection(
          IdSchema,
          z.any().meta({ description: 'The product identifier.' }),
        ),
      }),
    )
    .output(ListPortfoliosForProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
      description:
        'Lists all <code>PrincipalARN</code>s and corresponding <code>PrincipalType</code>s associated with the specified portfolio.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        PortfolioId: z.intersection(
          IdSchema,
          z.any().meta({ description: 'The portfolio identifier.' }),
        ),
      }),
    )
    .output(ListPrincipalsForPortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlans: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
      description:
        'Lists the plans for the specified provisioned product or all plans to which the user has access.',
      successDescription: 'Success',
    })
    .input(ListProvisionedProductPlansInputSchema)
    .output(ListProvisionedProductPlansOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifacts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts',
      description:
        'Lists all provisioning artifacts (also known as versions) for the specified product.',
      successDescription: 'Success',
    })
    .input(ListProvisioningArtifactsInputSchema)
    .output(ListProvisioningArtifactsOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
      description:
        'Lists all provisioning artifacts (also known as versions) for the specified self-service action.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        ServiceActionId: z.intersection(
          IdSchema,
          z
            .any()
            .meta({
              description:
                'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
            }),
        ),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProvisioningArtifactsForServiceActionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListRecordHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
      description: 'Lists the specified requests or all performed requests.',
      successDescription: 'Success',
    })
    .input(ListRecordHistoryInputSchema)
    .output(ListRecordHistoryOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOption: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
      description: 'Lists the resources associated with the specified TagOption.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        TagOptionId: z.intersection(
          TagOptionIdSchema,
          z.any().meta({ description: 'The TagOption identifier.' }),
        ),
        ResourceType: z
          .intersection(
            ResourceTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResourcesForTagOptionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListServiceActions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
      description: 'Lists all self-service actions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListServiceActionsOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
      description:
        'Returns a paginated list of self-service actions associated with the specified Product ID and Provisioning Artifact ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        ProductId: z.intersection(
          IdSchema,
          z
            .any()
            .meta({
              description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
            }),
        ),
        ProvisioningArtifactId: z.intersection(
          IdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
            }),
        ),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListServiceActionsForProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
      description:
        'Returns summary information about stack instances that are associated with the specified <code>CFN_STACKSET</code> type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. ',
      successDescription: 'Success',
    })
    .input(ListStackInstancesForProvisionedProductInputSchema)
    .output(ListStackInstancesForProvisionedProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceListTagOptions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
      description: 'Lists the specified TagOptions or all TagOptions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ListTagOptionsFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'The search filters. If no search filters are specified, the output includes all TagOptions.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTagOptionsOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
      description: ' Notifies the result of the provisioning engine execution. ',
      successDescription: 'Success',
    })
    .input(NotifyProvisionProductEngineWorkflowResultInputSchema)
    .output(NotifyProvisionProductEngineWorkflowResultOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
      description: ' Notifies the result of the terminate engine execution. ',
      successDescription: 'Success',
    })
    .input(NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema)
    .output(NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
      description: ' Notifies the result of the update engine execution. ',
      successDescription: 'Success',
    })
    .input(NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema)
    .output(NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceProvisionProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct',
      description:
        '<p> Provisions the specified product. </p> <p> A provisioned product is a resourced instance of a product. For example, provisioning a product that\'s based on an CloudFormation template launches an CloudFormation stack and its underlying resources. You can check the status of this request using <a>DescribeRecord</a>. </p> <p> If the request contains a tag key with an empty list of values, there\'s a tag conflict for that key. Don\'t include conflicted keys as tags, or this will cause the error "Parameter validation failed: Missing required parameter in Tags[<i>N</i>]:<i>Value</i>". </p> <note> <p> When provisioning a product that\'s been added to a portfolio, you must grant your user, group, or role access to the portfolio. For more information, see <a href="https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_users.html">Granting users access</a> in the <i>Service Catalog User Guide</i>. </p> </note>',
      successDescription: 'Success',
    })
    .input(ProvisionProductInputSchema)
    .output(ProvisionProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
      description: 'Rejects an offer to share the specified portfolio.',
      successDescription: 'Success',
    })
    .input(RejectPortfolioShareInputSchema)
    .output(RejectPortfolioShareOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
      description:
        '<p>Lists the provisioned products that are available (not terminated).</p> <p>To use additional filtering, see <a>SearchProvisionedProducts</a>.</p>',
      successDescription: 'Success',
    })
    .input(ScanProvisionedProductsInputSchema)
    .output(ScanProvisionedProductsOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceSearchProducts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
      description: 'Gets information about the products to which the caller has access.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            ProductViewFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ProductViewSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort field. If no value is specified, the results are not sorted.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order. If no value is specified, the results are not sorted.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchProductsOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdmin: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin',
      description:
        'Gets information about the products for the specified portfolio or all products.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        PortfolioId: z
          .intersection(IdSchema, z.any().meta({ description: 'The portfolio identifier.' }))
          .exactOptional(),
        Filters: z
          .intersection(
            ProductViewFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ProductViewSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort field. If no value is specified, the results are not sorted.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order. If no value is specified, the results are not sorted.',
              }),
          )
          .exactOptional(),
        ProductSource: z
          .intersection(
            ProductSourceSchema,
            z.any().meta({ description: 'Access level of the source of the product.' }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchProductsAsAdminOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProducts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts',
      description:
        'Gets information about the provisioned products that meet the specified criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        AccessLevelFilter: z
          .intersection(
            AccessLevelFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The access level to use to obtain results. The default is <code>User</code>.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            ProvisionedProductFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>"SearchQuery":["status:AVAILABLE"]</code> </p>',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortFieldSchema,
            z
              .any()
              .meta({
                description:
                  'The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order. If no value is specified, the results are not sorted.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchProvisionedProductsOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct',
      description:
        '<p>Terminates the specified provisioned product.</p> <p>This operation does not delete any records associated with the provisioned product.</p> <p>You can check the status of this request using <a>DescribeRecord</a>.</p>',
      successDescription: 'Success',
    })
    .input(TerminateProvisionedProductInputSchema)
    .output(TerminateProvisionedProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdateConstraint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint',
      description: 'Updates the specified constraint.',
      successDescription: 'Success',
    })
    .input(UpdateConstraintInputSchema)
    .output(UpdateConstraintOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio',
      description:
        '<p>Updates the specified portfolio.</p> <p>You cannot update a product that was shared with you.</p>',
      successDescription: 'Success',
    })
    .input(UpdatePortfolioInputSchema)
    .output(UpdatePortfolioOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare',
      description:
        '<p>Updates the specified portfolio share. You can use this API to enable or disable <code>TagOptions</code> sharing or Principal sharing for an existing portfolio share. </p> <p>The portfolio share cannot be updated if the <code>CreatePortfolioShare</code> operation is <code>IN_PROGRESS</code>, as the share is not available to recipient entities. In this case, you must wait for the portfolio share to be COMPLETED.</p> <p>You must provide the <code>accountId</code> or organization node in the input, but not both.</p> <p>If the portfolio is shared to both an external account and an organization node, and both shares need to be updated, you must invoke <code>UpdatePortfolioShare</code> separately for each share type. </p> <p>This API cannot be used for removing the portfolio share. You must use <code>DeletePortfolioShare</code> API for that action. </p> <note> <p>When you associate a principal with portfolio, a potential privilege escalation path may occur when that portfolio is then shared with other accounts. For a user in a recipient account who is <i>not</i> an Service Catalog Admin, but still has the ability to create Principals (Users/Groups/Roles), that user could create a role that matches a principal name association for the portfolio. Although this user may not know which principal names are associated through Service Catalog, they may be able to guess the user. If this potential escalation path is a concern, then Service Catalog recommends using <code>PrincipalType</code> as <code>IAM</code>. With this configuration, the <code>PrincipalARN</code> must already exist in the recipient account before it can be associated. </p> </note>',
      successDescription: 'Success',
    })
    .input(UpdatePortfolioShareInputSchema)
    .output(UpdatePortfolioShareOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct',
      description: 'Updates the specified product.',
      successDescription: 'Success',
    })
    .input(UpdateProductInputSchema)
    .output(UpdateProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProduct: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct',
      description:
        '<p>Requests updates to the configuration of the specified provisioned product.</p> <p>If there are tags associated with the object, they cannot be updated or added. Depending on the specific updates requested, this operation can update with no interruption, with some interruption, or replace the provisioned product entirely.</p> <p>You can check the status of this request using <a>DescribeRecord</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateProvisionedProductInputSchema)
    .output(UpdateProvisionedProductOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
      description: 'Requests updates to the properties of the specified provisioned product.',
      successDescription: 'Success',
    })
    .input(UpdateProvisionedProductPropertiesInputSchema)
    .output(UpdateProvisionedProductPropertiesOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
      description:
        '<p>Updates the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot update a provisioning artifact for a product that was shared with you.</p>',
      successDescription: 'Success',
    })
    .input(UpdateProvisioningArtifactInputSchema)
    .output(UpdateProvisioningArtifactOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdateServiceAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction',
      description: 'Updates a self-service action.',
      successDescription: 'Success',
    })
    .input(UpdateServiceActionInputSchema)
    .output(UpdateServiceActionOutputSchema),
  postXAmzTargetAWS242ServiceCatalogServiceUpdateTagOption: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
      description: 'Updates the specified TagOption.',
      successDescription: 'Success',
    })
    .input(UpdateTagOptionInputSchema)
    .output(UpdateTagOptionOutputSchema),
}
