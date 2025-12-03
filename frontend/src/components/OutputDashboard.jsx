import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { User, Building2, DollarSign, AlertCircle, Briefcase, CheckCircle2, Phone, Mail, Award, Globe, Users, Target, Calendar, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const OutputDashboard = ({ data }) => {
    if (!data) return null;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl mx-auto"
        >
            {/* Contact Details */}
            <motion.div variants={item}>
                <Card className="h-full border-l-4 border-l-blue-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-lg font-medium">Contact Details</CardTitle>
                        <User className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="space-y-4 pt-4">
                        <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                                {data.contact?.name ? data.contact.name.charAt(0) : '?'}
                            </div>
                            <div>
                                <p className="text-lg font-semibold">{data.contact?.name || "Unknown Contact"}</p>
                                <p className="text-sm text-muted-foreground">{data.contact?.title || "No Title"}</p>
                            </div>
                        </div>

                        <div className="grid gap-3">
                            <div className="flex items-center text-sm">
                                <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                                <span className={!data.contact?.email ? "text-muted-foreground italic" : ""}>
                                    {data.contact?.email || "Email not found"}
                                </span>
                            </div>
                            <div className="flex items-center text-sm">
                                <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                                <span className={!data.contact?.phone ? "text-muted-foreground italic" : ""}>
                                    {data.contact?.phone || "Phone not found"}
                                </span>
                            </div>
                            <div className="flex items-center text-sm">
                                <Award className="mr-2 h-4 w-4 text-muted-foreground" />
                                <span>{data.contact?.seniority || "Unknown Seniority"}</span>
                            </div>
                        </div>

                        <div className="pt-2">
                            {data.contact?.decision_maker && (
                                <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">
                                    <CheckCircle2 className="mr-1 h-3 w-3" /> Decision Maker
                                </Badge>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Company Details */}
            <motion.div variants={item}>
                <Card className="h-full border-l-4 border-l-indigo-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-lg font-medium">Company Details</CardTitle>
                        <Building2 className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="space-y-4 pt-4">
                        <div>
                            <p className="text-xl font-bold">{data.company?.name || "Unknown Company"}</p>
                            <p className="text-sm text-muted-foreground">{data.company?.industry || "Unknown Industry"}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center text-sm">
                                <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                                <span>{data.company?.size || "Unknown"} employees</span>
                            </div>
                            <div className="flex items-center text-sm">
                                <Globe className="mr-2 h-4 w-4 text-muted-foreground" />
                                <span className="truncate">{data.company?.website || "No website"}</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">Pain Points</p>
                            <div className="flex flex-wrap gap-2">
                                {(data.company?.pain_points || []).map((point, i) => (
                                    <Badge key={i} variant="outline" className="bg-red-50 text-red-700 border-red-200">
                                        {point}
                                    </Badge>
                                ))}
                                {(!data.company?.pain_points || data.company.pain_points.length === 0) && (
                                    <span className="text-sm text-muted-foreground italic">No pain points detected</span>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Deal Details */}
            <motion.div variants={item}>
                <Card className="h-full border-l-4 border-l-emerald-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-lg font-medium">Deal Details</CardTitle>
                        <DollarSign className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="space-y-4 pt-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground uppercase tracking-wider">Value</p>
                                <p className="text-lg font-bold text-emerald-600">{data.deal?.value || "Unknown"}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground uppercase tracking-wider">Budget</p>
                                <p className="text-lg font-semibold">{data.deal?.budget || "Unknown"}</p>
                            </div>
                        </div>

                        <div className="flex items-center text-sm">
                            <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span>Timeline: {data.deal?.timeline || "Not specified"}</span>
                        </div>

                        <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">Competitors</p>
                            <div className="flex flex-wrap gap-2">
                                {(data.deal?.competitors || []).map((comp, i) => (
                                    <Badge key={i} variant="secondary">
                                        {comp}
                                    </Badge>
                                ))}
                                {(!data.deal?.competitors || data.deal.competitors.length === 0) && (
                                    <span className="text-sm text-muted-foreground italic">None mentioned</span>
                                )}
                            </div>
                        </div>

                        <div className="bg-muted/50 p-3 rounded-md">
                            <p className="text-xs font-medium text-muted-foreground mb-1">Next Steps</p>
                            <p className="text-sm">{data.deal?.next_steps || "No clear next steps"}</p>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Sales Stage & Missing Info */}
            <motion.div variants={item} className="space-y-6">
                {/* Sales Stage */}
                <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium flex items-center">
                            <TrendingUp className="mr-2 h-5 w-5 text-purple-500" />
                            Sales Stage
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-purple-700">
                                {data.sales_stage_classification || "Unknown"}
                            </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                            Based on the conversation context and deal signals.
                        </p>
                    </CardContent>
                </Card>

                {/* Missing Info */}
                <Card className="border-l-4 border-l-amber-500 flex-1">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium flex items-center">
                            <AlertCircle className="mr-2 h-5 w-5 text-amber-500" />
                            Missing Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            {(data.missing_info || []).map((info, i) => (
                                <li key={i} className="flex items-center text-sm text-amber-700 bg-amber-50 px-3 py-1.5 rounded-md">
                                    <Target className="mr-2 h-3 w-3" />
                                    {info}
                                </li>
                            ))}
                            {(!data.missing_info || data.missing_info.length === 0) && (
                                <li className="text-sm text-green-600 flex items-center">
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    All key information extracted!
                                </li>
                            )}
                        </ul>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
};

export default OutputDashboard;
