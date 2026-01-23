
import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import { checkPrescriptionValidity } from '../utils/prescriptionUtils';
import { Upload, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function PrescriptionUpload({ onVerificationComplete }) {
    const [file, setFile] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState(null); // { status: 'Valid' | 'Invalid', reason: '', date: '' }
    const [progress, setProgress] = useState(0);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected) {
            setFile(selected);
            setResult(null);
            setProgress(0);
        }
    };

    const handleScan = async () => {
        if (!file) return;

        setScanning(true);
        setResult(null);
        setProgress(0);

        try {
            const worker = await Tesseract.createWorker({
                logger: m => {
                    if (m.status === 'recognizing text') {
                        setProgress(Math.floor(m.progress * 100));
                    }
                }
            });

            await worker.setParameters({
                tessedit_char_whitelist: '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz/.- ',
            });

            const { data: { text } } = await worker.recognize(file);
            console.log("OCR Text:", text);

            const verification = checkPrescriptionValidity(text);
            setResult(verification);

            if (onVerificationComplete) {
                onVerificationComplete(verification);
            }

            await worker.terminate();
        } catch (error) {
            console.error("OCR Error:", error);
            setResult({ status: 'Error', reason: 'Failed to scan image. Please try again.', date: null });
        } finally {
            setScanning(false);
        }
    };

    return (
        <div className="card" style={{ marginBottom: '2rem', border: '1px dashed #CBD5E1' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Upload size={20} /> Upload Prescription
            </h3>

            <p style={{ fontSize: '0.9rem', color: '#64748B', marginBottom: '1rem' }}>
                Upload your prescription to verify it. Date must be within the last 2 months.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ fontSize: '0.9rem' }}
                />

                <button
                    onClick={handleScan}
                    className="btn btn-primary"
                    disabled={!file || scanning}
                    style={{ minWidth: '120px', justifyContent: 'center' }}
                >
                    {scanning ? <Loader2 className="animate-spin" size={18} /> : 'Verify Now'}
                </button>
            </div>

            {scanning && (
                <div style={{ marginTop: '1rem' }}>
                    <div style={{ background: '#E2E8F0', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${progress}%`, background: 'var(--color-primary)', height: '100%', transition: 'width 0.2s' }} />
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#64748B', marginTop: '4px', textAlign: 'right' }}>Scanning... {progress}%</p>
                </div>
            )}

            {result && (
                <div style={{
                    marginTop: '1.5rem',
                    padding: '1rem',
                    borderRadius: '8px',
                    background: result.status === 'Valid' ? '#F0FDF4' : '#FEF2F2',
                    border: `1px solid ${result.status === 'Valid' ? '#86EFAC' : '#FECACA'}`,
                    display: 'flex',
                    alignItems: 'start',
                    gap: '12px'
                }}>
                    {result.status === 'Valid' ? (
                        <CheckCircle color="#16A34A" size={24} />
                    ) : (
                        <AlertCircle color="#DC2626" size={24} />
                    )}
                    <div>
                        <h4 style={{
                            margin: 0,
                            color: result.status === 'Valid' ? '#16A34A' : '#DC2626',
                            fontSize: '1rem'
                        }}>
                            Prescription {result.status}
                        </h4>
                        <p style={{ margin: '4px 0 0 0', fontSize: '0.9rem', color: '#374151' }}>
                            {result.reason}
                        </p>
                        {result.date && (
                            <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#64748B' }}>
                                Detected Date: {result.date}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
