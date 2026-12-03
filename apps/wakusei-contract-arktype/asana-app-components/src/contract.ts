import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActionFormOnChangeRequestSchema,
  ActionFormSubmissionRequestSchema,
  AttachResourceRequestSchema,
  AttachedResourceResponseSchema,
  FormMetadataResponseSchema,
  FormOnChangeRequestSchema,
  OnSubmitCallbackRequestSchema,
  RanActionResponseSchema,
  RunActionRequestSchema,
  TypeaheadListRequestSchema,
  TypeaheadListResponseSchema,
  WidgetMetadataResponseSchema,
} from './components'

export const contract = {
  getWidgetMetadataUrlPathPlaceholder: oc
    .route({
      method: 'GET',
      path: '/widget_metadata_url_path_placeholder',
      tags: ['Widgets'],
      summary: 'Get widget metadata',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGet the metadata from the app server to render a widget. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/92841480867031372af8983f2906d26fbff6a2cc/ac-widget-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/92841480867031372af8983f2906d26fbff6a2cc/ac-widget-metadata.png" alt="App components widget metadata request flow"/>\n</a>',
      successDescription: 'Successfully retrieved the metadata for a single widget.',
    })
    .input(
      type({
        resource_url: type('string'),
        workspace: type('string'),
        task: type('string'),
        user: type('string'),
        attachment: type('string'),
        expires_at: type('string'),
      }),
    )
    .output(WidgetMetadataResponseSchema),
  postResourceAttachUrlPathPlaceholder: oc
    .route({
      method: 'POST',
      path: '/resource_attach_url_path_placeholder',
      tags: ['Lookups'],
      summary: 'Attach resource',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen the user attaches a resource URL to a task, Asana will make a signed request to the specified `resource_attach_url` in the app configuration. Information about the attached resource should be included in the response.',
      successDescription: 'Successfully attached the resource to the given object.',
    })
    .input(AttachResourceRequestSchema)
    .output(AttachedResourceResponseSchema),
  getResourceTypeaheadUrlPathPlaceholder: oc
    .route({
      method: 'GET',
      path: '/resource_typeahead_url_path_placeholder',
      tags: ['Lookups'],
      summary: 'Get lookup typeahead results',
      description:
        "_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGets typeahead results to render as a dropdown list in the resource lookup input field.\n\nWhen the user types into the lookup input field, Asana will send a request containing the entered string to the application's `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. When the user selects an item from the list, Asana will send a [resource attach](/reference/attachresource) request to the app server, then process the response and render the attached resource in the widget.",
      successDescription: 'Successfully retrieved typeahead results.',
    })
    .input(TypeaheadListRequestSchema)
    .output(TypeaheadListResponseSchema),
  getFormMetadataUrlPathPlaceholder: oc
    .route({
      method: 'GET',
      path: '/form_metadata_url_path_placeholder',
      tags: ['Modal forms'],
      summary: 'Get form metadata',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGet the metadata from the app server to render a form. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/65a45303b5fb79a69a322593627e3b9521c68ba1/ac-form-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/65a45303b5fb79a69a322593627e3b9521c68ba1/ac-form-metadata.png" alt="App components form metadata request flow"/>\n</a>',
      successDescription: 'Successfully retrieved the metadata for a single form.',
    })
    .input(
      type({
        workspace: type('string'),
        task: type('string'),
        user: type('string'),
        expires_at: type('string'),
      }),
    )
    .output(FormMetadataResponseSchema),
  getModalFormTypeaheadUrlPathPlaceholder: oc
    .route({
      method: 'GET',
      path: '/modal_form_typeahead_url_path_placeholder',
      tags: ['Modal forms'],
      summary: 'Get modal form typeahead results',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nIf a modal form field is of type `typehead`, this operation gets typeahead results to render as a dropdown list.\n\nWhen the user types into a modal form form field, Asana will send a request containing the entered string to the application\'s `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9ddc32f45cb458d111912b8fe8353bf8f682d6b9/ac-form-typeahead.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9ddc32f45cb458d111912b8fe8353bf8f682d6b9/ac-form-typeahead.png" alt="App components form typeahead request flow"/>\n</a>',
      successDescription: 'Successfully retrieved typeahead results.',
    })
    .input(TypeaheadListRequestSchema)
    .output(TypeaheadListResponseSchema),
  getRuleActionTypeaheadUrlPathPlaceholder: oc
    .route({
      method: 'GET',
      path: '/rule_action_typeahead_url_path_placeholder',
      tags: ['Rule actions'],
      summary: 'Get rule action typeahead results',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nIn a rule action typeahead form field, this operation gets typeahead results to render as a dropdown list. Typeahead results are limited to 50 items.\n\nWhen the user types into a rule action form field, Asana will send a request containing the entered string to the application\'s `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9f4a9e93ba7e91e44c4ab09eeecf440992a5d789/ac-rule-typeahead.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9f4a9e93ba7e91e44c4ab09eeecf440992a5d789/ac-rule-typeahead.png" alt="App components rule typeahead request flow"/>\n</a>',
      successDescription: 'Successfully retrieved typeahead results.',
    })
    .input(TypeaheadListRequestSchema)
    .output(TypeaheadListResponseSchema),
  postOnChangeCallbackPathPlaceholder: oc
    .route({
      method: 'POST',
      path: '/on_change_callback_path_placeholder',
      tags: ['Modal forms'],
      summary: 'On change callback',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a watched field\'s value changes within a form. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b013ab17e2c82e44ede3bc8f1cdfcf48b79fa6d/ac-form-on-change.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b013ab17e2c82e44ede3bc8f1cdfcf48b79fa6d/ac-form-on-change.png" alt="App components form on change request flow"/>\n</a>',
      successDescription: 'Successfully returned the new state of the form.',
    })
    .input(FormOnChangeRequestSchema)
    .output(FormMetadataResponseSchema),
  postOnSubmitCallbackPathPlaceholder: oc
    .route({
      method: 'POST',
      path: '/on_submit_callback_path_placeholder',
      tags: ['Modal forms'],
      summary: 'On submit callback',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a form is submitted. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/a58c2641ab72105505ea9d63cf27098d79e56c71/ac-form-on-submit.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/a58c2641ab72105505ea9d63cf27098d79e56c71/ac-form-on-submit.png" alt="App components form on submit request flow"/>\n</a>',
      successDescription: 'Successfully attached the resource created by the form.',
    })
    .input(OnSubmitCallbackRequestSchema)
    .output(AttachedResourceResponseSchema),
  postRunActionUrlPathPlaceholder: oc
    .route({
      method: 'POST',
      path: '/run_action_url_path_placeholder',
      tags: ['Rule actions'],
      summary: 'Run action',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe request made when an action is triggered. Rule actions in rules containing a "Task added to this project" trigger have a 2 minute delay for newly created tasks in that project. This is to provide time for the creating user to fill out task details (name, description, etc.) before the rule action is triggered.\n\nAn app server must be hosted in order for rule actions to function. For a brief list of popular hosting options, see [hosting](/docs/hosting). <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/89ac88743dd7446b7ae94ba88937349cdc50f70f/ac-rule-run-action.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/89ac88743dd7446b7ae94ba88937349cdc50f70f/ac-rule-run-action.png" alt="App components rule run action request flow"/>\n</a>',
      successDescription: 'Successfully attached the resource created by the form.',
    })
    .input(RunActionRequestSchema)
    .output(RanActionResponseSchema),
  getActionMetadataUrlPathPlaceholder: oc
    .route({
      method: 'GET',
      path: '/action.metadata_url_path_placeholder',
      tags: ['Rule actions'],
      summary: 'Get action metadata',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen a user has navigated to the [custom rule builder](https://asana.com/guide/help/premium/rules#gl-create-rule) UI and selected a rule action (either through the sidebar or via a rule preset), Asana will make a request to the app to get the configuration form definition for the chosen rule action. This will initiate the flow to configure a new rule action or edit the configuration of an existing rule action. This is the endpoint and schema for updating rule actions; app triggers (V2) will be analogous. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/54149144bfbdb0897a8720f8411586d4ab86b545/ac-rule-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/54149144bfbdb0897a8720f8411586d4ab86b545/ac-rule-metadata.png" alt="App components rule metadata request flow"/>\n</a>',
      successDescription: 'Successfully retrieved the metadata for a single action.',
    })
    .input(
      type({
        'action?': type('string'),
        action_type: type('string'),
        project: type('string'),
        workspace: type('string'),
        user: type('string'),
        expires_at: type('string'),
      }),
    )
    .output(FormMetadataResponseSchema),
  postActionOnChangeCallbackPathPlaceholder: oc
    .route({
      method: 'POST',
      path: '/action.on_change_callback_path_placeholder',
      tags: ['Rule actions'],
      summary: 'On action change callback',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a watched field\'s value changes within an action form. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/e17aad6e1b091b6fa410679d417d4c48643339ea/ac-rule-on-change.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/e17aad6e1b091b6fa410679d417d4c48643339ea/ac-rule-on-change.png" alt="App components rule on change request flow"/>\n</a>',
      successDescription: 'Successfully returned the new state of the form.',
    })
    .input(ActionFormOnChangeRequestSchema)
    .output(FormMetadataResponseSchema),
  postActionOnSubmitCallbackPathPlaceholder: oc
    .route({
      method: 'POST',
      path: '/action.on_submit_callback_path_placeholder',
      tags: ['Rule actions'],
      summary: 'On action submit callback',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe form is submitted when the user chooses to create their rule. Asana will create the rule action data model object and make a signed request to the `on_submit_callback` specified in the form metadata returned from the fetch/update rule action form endpoints. Information about the created rule action should be included in the response if it was successfully created. This is the endpoint and schema for updating rule actions; app triggers (V2) will be analogous.\n\nThe request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/6d4527451c4c506efec463438b506fb8a2e6d73f/ac-rule-on-submit.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/6d4527451c4c506efec463438b506fb8a2e6d73f/ac-rule-on-submit.png" alt="App components rule on submit request flow"/>\n</a>',
      successDescription: 'Successfully handled form submission.',
    })
    .input(ActionFormSubmissionRequestSchema),
}
