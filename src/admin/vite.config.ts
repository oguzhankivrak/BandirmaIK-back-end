import { mergeConfig, type UserConfig } from 'vite';

export default (config: UserConfig) => {
    return mergeConfig(config, {
        server: {
            host: true,
            port: 1338,
            strictPort: true,
            allowedHosts: ['localhost', '127.0.0.1', 'api.dev.bandirmabel.com', 'dev.bandirmabel.com'],
        },
    });
};
