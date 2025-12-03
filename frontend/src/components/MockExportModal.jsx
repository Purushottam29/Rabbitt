import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { Button } from './ui/button';

const MockExportModal = ({ isOpen, onClose, data }) => {
    if (!isOpen || !data) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-background rounded-xl shadow-lg w-full max-w-md overflow-hidden border"
                >
                    <div className="p-6 text-center space-y-6">
                        <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="h-10 w-10 text-green-600" />
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold tracking-tight">Export Successful!</h3>
                            <p className="text-muted-foreground">
                                The data has been successfully pushed to your CRM.
                            </p>
                        </div>

                        <div className="bg-muted/50 rounded-lg p-4 space-y-3 text-left">
                            <div className="flex items-center space-x-3">
                                <div className="h-2 w-2 rounded-full bg-green-500" />
                                <span className="text-sm font-medium">Contact: {data.contact.name} created</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="h-2 w-2 rounded-full bg-green-500" />
                                <span className="text-sm font-medium">Company: {data.company.name} created</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="h-2 w-2 rounded-full bg-green-500" />
                                <span className="text-sm font-medium">Deal: {data.deal.value} opportunity created</span>
                            </div>
                        </div>

                        <p className="text-xs text-muted-foreground italic">
                            * This is a mock export for demo purposes. No actual data was sent.
                        </p>

                        <Button onClick={onClose} className="w-full" size="lg">
                            Close
                        </Button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default MockExportModal;
