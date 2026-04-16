import type { ImgHTMLAttributes } from 'react';

type AppLogoIconProps = ImgHTMLAttributes<HTMLImageElement>;

export default function AppLogoIcon({
    className = '',
    alt = 'CAMP-BIOTICS Seal',
    ...props
}: AppLogoIconProps) {
    return (
        <img
            {...props}
            src="/images/brand/camp-biotics-seal-eng.png"
            alt={alt}
            className={className}
        />
    );
}