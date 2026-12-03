import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptDomainTransferFromAnotherAwsAccountRequestSchema,
  AcceptDomainTransferFromAnotherAwsAccountResponseSchema,
  AssociateDelegationSignerToDomainRequestSchema,
  AssociateDelegationSignerToDomainResponseSchema,
  CancelDomainTransferToAnotherAwsAccountRequestSchema,
  CancelDomainTransferToAnotherAwsAccountResponseSchema,
  CheckDomainAvailabilityRequestSchema,
  CheckDomainAvailabilityResponseSchema,
  CheckDomainTransferabilityRequestSchema,
  CheckDomainTransferabilityResponseSchema,
  DeleteDomainRequestSchema,
  DeleteDomainResponseSchema,
  DeleteTagsForDomainRequestSchema,
  DeleteTagsForDomainResponseSchema,
  DisableDomainAutoRenewRequestSchema,
  DisableDomainAutoRenewResponseSchema,
  DisableDomainTransferLockRequestSchema,
  DisableDomainTransferLockResponseSchema,
  DisassociateDelegationSignerFromDomainRequestSchema,
  DisassociateDelegationSignerFromDomainResponseSchema,
  EnableDomainAutoRenewRequestSchema,
  EnableDomainAutoRenewResponseSchema,
  EnableDomainTransferLockRequestSchema,
  EnableDomainTransferLockResponseSchema,
  FilterConditionsSchema,
  GetContactReachabilityStatusRequestSchema,
  GetContactReachabilityStatusResponseSchema,
  GetDomainDetailRequestSchema,
  GetDomainDetailResponseSchema,
  GetDomainSuggestionsRequestSchema,
  GetDomainSuggestionsResponseSchema,
  GetOperationDetailRequestSchema,
  GetOperationDetailResponseSchema,
  ListDomainsResponseSchema,
  ListOperationsResponseSchema,
  ListOperationsSortAttributeNameSchema,
  ListPricesResponseSchema,
  ListTagsForDomainRequestSchema,
  ListTagsForDomainResponseSchema,
  OperationStatusListSchema,
  OperationTypeListSchema,
  PushDomainRequestSchema,
  RegisterDomainRequestSchema,
  RegisterDomainResponseSchema,
  RejectDomainTransferFromAnotherAwsAccountRequestSchema,
  RejectDomainTransferFromAnotherAwsAccountResponseSchema,
  RenewDomainRequestSchema,
  RenewDomainResponseSchema,
  ResendContactReachabilityEmailRequestSchema,
  ResendContactReachabilityEmailResponseSchema,
  ResendOperationAuthorizationRequestSchema,
  RetrieveDomainAuthCodeRequestSchema,
  RetrieveDomainAuthCodeResponseSchema,
  SortConditionSchema,
  SortOrderSchema,
  TimestampSchema,
  TldNameSchema,
  TransferDomainRequestSchema,
  TransferDomainResponseSchema,
  TransferDomainToAnotherAwsAccountRequestSchema,
  TransferDomainToAnotherAwsAccountResponseSchema,
  UpdateDomainContactPrivacyRequestSchema,
  UpdateDomainContactPrivacyResponseSchema,
  UpdateDomainContactRequestSchema,
  UpdateDomainContactResponseSchema,
  UpdateDomainNameserversRequestSchema,
  UpdateDomainNameserversResponseSchema,
  UpdateTagsForDomainRequestSchema,
  UpdateTagsForDomainResponseSchema,
  ViewBillingResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
      description:
        '<p>Accepts the transfer of a domain from another Amazon Web Services account to the currentAmazon Web Services account. You initiate a transfer between Amazon Web Services accounts using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>.</p> <p>If you use the CLI command at <a href="https://docs.aws.amazon.com/cli/latest/reference/route53domains/accept-domain-transfer-from-another-aws-account.html">accept-domain-transfer-from-another-aws-account</a>, use JSON format as input instead of text because otherwise CLI will throw an error from domain transfer input that includes single quotes.</p> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
      successDescription: 'Success',
    })
    .input(AcceptDomainTransferFromAnotherAwsAccountRequestSchema)
    .output(AcceptDomainTransferFromAnotherAwsAccountResponseSchema),
  postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
      description:
        '<p> Creates a delegation signer (DS) record in the registry zone for this domain name.</p> <p>Note that creating DS record at the registry impacts DNSSEC validation of your DNS records. This action may render your domain name unavailable on the internet if the steps are completed in the wrong order, or with incorrect timing. For more information about DNSSEC signing, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec.html">Configuring DNSSEC signing</a> in the <i>Route 53 developer guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(AssociateDelegationSignerToDomainRequestSchema)
    .output(AssociateDelegationSignerToDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
      description:
        '<p>Cancels the transfer of a domain from the current Amazon Web Services account to another Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>. </p> <important> <p>You must cancel the transfer before the other Amazon Web Services account accepts the transfer using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AcceptDomainTransferFromAnotherAwsAccount.html">AcceptDomainTransferFromAnotherAwsAccount</a>.</p> </important> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
      successDescription: 'Success',
    })
    .input(CancelDomainTransferToAnotherAwsAccountRequestSchema)
    .output(CancelDomainTransferToAnotherAwsAccountResponseSchema),
  postXAmzTargetRoute53DomainsV20140515CheckDomainAvailability: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
      description:
        'This operation checks the availability of one domain name. Note that if the availability status of a domain is pending, you must submit another request to determine the availability of the domain name.',
      successDescription: 'Success',
    })
    .input(CheckDomainAvailabilityRequestSchema)
    .output(CheckDomainAvailabilityResponseSchema),
  postXAmzTargetRoute53DomainsV20140515CheckDomainTransferability: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
      description: 'Checks whether a domain name can be transferred to Amazon Route 53. ',
      successDescription: 'Success',
    })
    .input(CheckDomainTransferabilityRequestSchema)
    .output(CheckDomainTransferabilityResponseSchema),
  postXAmzTargetRoute53DomainsV20140515DeleteDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.DeleteDomain',
      description:
        '<p>This operation deletes the specified domain. This action is permanent. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-delete.html">Deleting a domain name registration</a>.</p> <p>To transfer the domain registration to another registrar, use the transfer process that’s provided by the registrar to which you want to transfer the registration. Otherwise, the following apply:</p> <ol> <li> <p>You can’t get a refund for the cost of a deleted domain registration.</p> </li> <li> <p>The registry for the top-level domain might hold the domain name for a brief time before releasing it for other users to register (varies by registry). </p> </li> <li> <p>When the registration has been deleted, we\'ll send you a confirmation to the registrant contact. The email will come from <code>noreply@domainnameverification.net</code> or <code>noreply@registrar.amazon.com</code>.</p> </li> </ol>',
      successDescription: 'Success',
    })
    .input(DeleteDomainRequestSchema)
    .output(DeleteDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain',
      description:
        '<p>This operation deletes the specified tags for a domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
      successDescription: 'Success',
    })
    .input(DeleteTagsForDomainRequestSchema)
    .output(DeleteTagsForDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenew: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
      description:
        'This operation disables automatic renewal of domain registration for the specified domain.',
      successDescription: 'Success',
    })
    .input(DisableDomainAutoRenewRequestSchema)
    .output(DisableDomainAutoRenewResponseSchema),
  postXAmzTargetRoute53DomainsV20140515DisableDomainTransferLock: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
      description:
        'This operation removes the transfer lock on the domain (specifically the <code>clientTransferProhibited</code> status) to allow domain transfers. We recommend you refrain from performing this action unless you intend to transfer the domain to a different registrar. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.',
      successDescription: 'Success',
    })
    .input(DisableDomainTransferLockRequestSchema)
    .output(DisableDomainTransferLockResponseSchema),
  postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
      description:
        'Deletes a delegation signer (DS) record in the registry zone for this domain name.',
      successDescription: 'Success',
    })
    .input(DisassociateDelegationSignerFromDomainRequestSchema)
    .output(DisassociateDelegationSignerFromDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenew: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
      description:
        '<p>This operation configures Amazon Route 53 to automatically renew the specified domain before the domain registration expires. The cost of renewing your domain registration is billed to your Amazon Web Services account.</p> <p>The period during which you can renew a domain name varies by TLD. For a list of TLDs and their renewal policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains That You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>. Route 53 requires that you renew before the end of the renewal period so we can complete processing before the deadline.</p>',
      successDescription: 'Success',
    })
    .input(EnableDomainAutoRenewRequestSchema)
    .output(EnableDomainAutoRenewResponseSchema),
  postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLock: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
      description:
        'This operation sets the transfer lock on the domain (specifically the <code>clientTransferProhibited</code> status) to prevent domain transfers. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.',
      successDescription: 'Success',
    })
    .input(EnableDomainTransferLockRequestSchema)
    .output(EnableDomainTransferLockResponseSchema),
  postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
      description:
        '<p>For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation returns information about whether the registrant contact has responded.</p> <p>If you want us to resend the email, use the <code>ResendContactReachabilityEmail</code> operation.</p>',
      successDescription: 'Success',
    })
    .input(GetContactReachabilityStatusRequestSchema)
    .output(GetContactReachabilityStatusResponseSchema),
  postXAmzTargetRoute53DomainsV20140515GetDomainDetail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
      description:
        'This operation returns detailed information about a specified domain that is associated with the current Amazon Web Services account. Contact information for the domain is also returned as part of the output.',
      successDescription: 'Success',
    })
    .input(GetDomainDetailRequestSchema)
    .output(GetDomainDetailResponseSchema),
  postXAmzTargetRoute53DomainsV20140515GetDomainSuggestions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
      description: 'The GetDomainSuggestions operation returns a list of suggested domain names.',
      successDescription: 'Success',
    })
    .input(GetDomainSuggestionsRequestSchema)
    .output(GetDomainSuggestionsResponseSchema),
  postXAmzTargetRoute53DomainsV20140515GetOperationDetail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
      description:
        'This operation returns the current status of an operation that is not completed.',
      successDescription: 'Success',
    })
    .input(GetOperationDetailRequestSchema)
    .output(GetOperationDetailResponseSchema),
  postXAmzTargetRoute53DomainsV20140515ListDomains: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.ListDomains',
      description:
        'This operation returns all the domain names registered with Amazon Route 53 for the current Amazon Web Services account if no filtering conditions are used.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        FilterConditions: z
          .intersection(
            FilterConditionsSchema,
            z
              .any()
              .meta({
                description:
                  'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
              }),
          )
          .exactOptional(),
        SortCondition: z
          .intersection(
            SortConditionSchema,
            z
              .any()
              .meta({
                description:
                  'A complex type that contains information about the requested ordering of domains in the returned list.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDomainsResponseSchema),
  postXAmzTargetRoute53DomainsV20140515ListOperations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
      description:
        '<p>Returns information about all of the operations that return an operation ID and that have ever been performed on domains that were registered by the current account. </p> <p>This command runs only in the us-east-1 Region.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        SubmittedSince: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            OperationStatusListSchema,
            z.any().meta({ description: ' The status of the operations. ' }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            OperationTypeListSchema,
            z.any().meta({ description: ' An arrays of the domains operation types. ' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListOperationsSortAttributeNameSchema,
            z.any().meta({ description: ' The sort type for returned values. ' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  ' The sort order ofr returned values, either ascending or descending. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema),
  postXAmzTargetRoute53DomainsV20140515ListPrices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.ListPrices',
      description:
        '<p>Lists the following prices for either all the TLDs supported by Route 53, or the specified TLD:</p> <ul> <li> <p>Registration</p> </li> <li> <p>Transfer</p> </li> <li> <p>Owner change</p> </li> <li> <p>Domain renewal</p> </li> <li> <p>Domain restoration</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Tld: z
          .intersection(
            TldNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The TLD for which you want to receive the pricing information. For example. <code>.net</code>.</p> <p>If a <code>Tld</code> value is not provided, a list of prices for all TLDs supported by Route 53 is returned.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPricesResponseSchema),
  postXAmzTargetRoute53DomainsV20140515ListTagsForDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain',
      description:
        '<p>This operation returns all of the tags that are associated with the specified domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
      successDescription: 'Success',
    })
    .input(ListTagsForDomainRequestSchema)
    .output(ListTagsForDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515PushDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.PushDomain',
      description:
        '<p> Moves a domain from Amazon Web Services to another registrar. </p> <p>Supported actions:</p> <ul> <li> <p>Changes the IPS tags of a .uk domain, and pushes it to transit. Transit means that the domain is ready to be transferred to another registrar.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(PushDomainRequestSchema),
  postXAmzTargetRoute53DomainsV20140515RegisterDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.RegisterDomain',
      description:
        '<p>This operation registers a domain. Domains are registered either by Amazon Registrar (for .com, .net, and .org domains) or by our registrar associate, Gandi (for all other domains). For some top-level domains (TLDs), this operation requires extra parameters.</p> <p>When you register a domain, Amazon Route 53 does the following:</p> <ul> <li> <p>Creates a Route 53 hosted zone that has the same name as the domain. Route 53 assigns four name servers to your hosted zone and automatically updates your domain registration with the names of these name servers.</p> </li> <li> <p>Enables auto renew, so your domain registration will renew automatically each year. We\'ll notify you in advance of the renewal date so you can choose whether to renew the registration.</p> </li> <li> <p>Optionally enables privacy protection, so WHOIS queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you don\'t enable privacy protection, WHOIS queries return the information that you entered for the administrative, registrant, and technical contacts.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> </li> <li> <p>If registration is successful, returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant is notified by email.</p> </li> <li> <p>Charges your Amazon Web Services account an amount based on the top-level domain. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(RegisterDomainRequestSchema)
    .output(RegisterDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
      description:
        '<p>Rejects the transfer of a domain from another Amazon Web Services account to the current Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>. </p> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
      successDescription: 'Success',
    })
    .input(RejectDomainTransferFromAnotherAwsAccountRequestSchema)
    .output(RejectDomainTransferFromAnotherAwsAccountResponseSchema),
  postXAmzTargetRoute53DomainsV20140515RenewDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.RenewDomain',
      description:
        '<p>This operation renews a domain for the specified number of years. The cost of renewing your domain is billed to your Amazon Web Services account.</p> <p>We recommend that you renew your domain several weeks before the expiration date. Some TLD registries delete domains before the expiration date if you haven\'t renewed far enough in advance. For more information about renewing domain registration, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-renew.html">Renewing Registration for a Domain</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(RenewDomainRequestSchema)
    .output(RenewDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
      description:
        'For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation resends the confirmation email to the current email address for the registrant contact.',
      successDescription: 'Success',
    })
    .input(ResendContactReachabilityEmailRequestSchema)
    .output(ResendContactReachabilityEmailResponseSchema),
  postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
      description: ' Resend the form of authorization email for this operation. ',
      successDescription: 'Success',
    })
    .input(ResendOperationAuthorizationRequestSchema),
  postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
      description:
        'This operation returns the authorization code for the domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
      successDescription: 'Success',
    })
    .input(RetrieveDomainAuthCodeRequestSchema)
    .output(RetrieveDomainAuthCodeResponseSchema),
  postXAmzTargetRoute53DomainsV20140515TransferDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.TransferDomain',
      description:
        '<p>Transfers a domain from another registrar to Amazon Route 53. When the transfer is complete, the domain is registered either with Amazon Registrar (for .com, .net, and .org domains) or with our registrar associate, Gandi (for all other TLDs).</p> <p>For more information about transferring domains, see the following topics:</p> <ul> <li> <p>For transfer requirements, a detailed procedure, and information about viewing the status of a domain that you\'re transferring to Route 53, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-transfer-to-route-53.html">Transferring Registration for a Domain to Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> <li> <p>For information about how to transfer a domain from one Amazon Web Services account to another, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>. </p> </li> <li> <p>For information about how to transfer a domain to another domain registrar, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-transfer-from-route-53.html">Transferring a Domain from Amazon Route 53 to Another Registrar</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul> <p>If the registrar for your domain is also the DNS service provider for the domain, we highly recommend that you transfer your DNS service to Route 53 or to another DNS service provider before you transfer your registration. Some registrars provide free DNS service when you purchase a domain registration. When you transfer the registration, the previous registrar will not renew your domain registration and could end your DNS service at any time.</p> <important> <p>If the registrar for your domain is also the DNS service provider for the domain and you don\'t transfer DNS service to another provider, your website, email, and the web applications associated with the domain might become unavailable.</p> </important> <p>If the transfer is successful, this method returns an operation ID that you can use to track the progress and completion of the action. If the transfer doesn\'t complete successfully, the domain registrant will be notified by email.</p>',
      successDescription: 'Success',
    })
    .input(TransferDomainRequestSchema)
    .output(TransferDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount',
      description:
        '<p>Transfers a domain from the current Amazon Web Services account to another Amazon Web Services account. Note the following:</p> <ul> <li> <p>The Amazon Web Services account that you\'re transferring the domain to must accept the transfer. If the other account doesn\'t accept the transfer within 3 days, we cancel the transfer. See <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AcceptDomainTransferFromAnotherAwsAccount.html">AcceptDomainTransferFromAnotherAwsAccount</a>. </p> </li> <li> <p>You can cancel the transfer before the other account accepts it. See <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_CancelDomainTransferToAnotherAwsAccount.html">CancelDomainTransferToAnotherAwsAccount</a>. </p> </li> <li> <p>The other account can reject the transfer. See <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_RejectDomainTransferFromAnotherAwsAccount.html">RejectDomainTransferFromAnotherAwsAccount</a>. </p> </li> </ul> <important> <p>When you transfer a domain from one Amazon Web Services account to another, Route 53 doesn\'t transfer the hosted zone that is associated with the domain. DNS resolution isn\'t affected if the domain and the hosted zone are owned by separate accounts, so transferring the hosted zone is optional. For information about transferring the hosted zone to another Amazon Web Services account, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zones-migrating.html">Migrating a Hosted Zone to a Different Amazon Web Services Account</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </important> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
      successDescription: 'Success',
    })
    .input(TransferDomainToAnotherAwsAccountRequestSchema)
    .output(TransferDomainToAnotherAwsAccountResponseSchema),
  postXAmzTargetRoute53DomainsV20140515UpdateDomainContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact',
      description:
        '<p>This operation updates the contact information for a particular domain. You must specify information for at least one contact: registrant, administrator, or technical.</p> <p>If the update is successful, this method returns an operation ID that you can use to track the progress and completion of the operation. If the request is not completed successfully, the domain registrant will be notified by email.</p>',
      successDescription: 'Success',
    })
    .input(UpdateDomainContactRequestSchema)
    .output(UpdateDomainContactResponseSchema),
  postXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy',
      description:
        '<p>This operation updates the specified domain contact\'s privacy setting. When privacy protection is enabled, contact information such as email address is replaced either with contact information for Amazon Registrar (for .com, .net, and .org domains) or with contact information for our registrar associate, Gandi.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>This operation affects only the contact information for the specified contact type (administrative, registrant, or technical). If the request succeeds, Amazon Route 53 returns an operation ID that you can use with <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to track the progress and completion of the action. If the request doesn\'t complete successfully, the domain registrant will be notified by email.</p> <important> <p>By disabling the privacy service via API, you consent to the publication of the contact information provided for this domain via the public WHOIS database. You certify that you are the registrant of this domain name and have the authority to make this decision. You may withdraw your consent at any time by enabling privacy protection using either <code>UpdateDomainContactPrivacy</code> or the Route 53 console. Enabling privacy protection removes the contact information provided for this domain from the WHOIS database. For more information on our privacy practices, see <a href="https://aws.amazon.com/privacy/">https://aws.amazon.com/privacy/</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateDomainContactPrivacyRequestSchema)
    .output(UpdateDomainContactPrivacyResponseSchema),
  postXAmzTargetRoute53DomainsV20140515UpdateDomainNameservers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
      description:
        '<p>This operation replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.</p>',
      successDescription: 'Success',
    })
    .input(UpdateDomainNameserversRequestSchema)
    .output(UpdateDomainNameserversResponseSchema),
  postXAmzTargetRoute53DomainsV20140515UpdateTagsForDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain',
      description:
        '<p>This operation adds or updates tags for a specified domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
      successDescription: 'Success',
    })
    .input(UpdateTagsForDomainRequestSchema)
    .output(UpdateTagsForDomainResponseSchema),
  postXAmzTargetRoute53DomainsV20140515ViewBilling: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
      description:
        'Returns all the domain-related billing records for the current Amazon Web Services account for a specified period',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Start: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
              }),
          )
          .exactOptional(),
        End: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ViewBillingResponseSchema),
}
