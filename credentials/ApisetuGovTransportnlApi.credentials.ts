import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovTransportnlApi implements ICredentialType {
        name = 'N8nDevApisetuGovTransportnlApi';

        displayName = 'Apisetu Gov Transportnl API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovTransportnl/apisetu-gov-transportnl.svg', dark: 'file:../nodes/ApisetuGovTransportnl/apisetu-gov-transportnl.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/transportnl/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/transportnl/v3',
                        description: 'The base URL of your Apisetu Gov Transportnl API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
