import { QRCodeSVG } from 'qrcode.react';

type Props = {
    value: string;
    size?: number;
};

export function QrCode({ value, size = 240 }: Props) {
    return (
        <div className="rounded-2xl bg-white p-4 shadow-sm">
            <QRCodeSVG
                value={value}
                size={size}
                level="M"
                marginSize={0}
                bgColor="#ffffff"
                fgColor="#000000"
            />
        </div>
    );
}
